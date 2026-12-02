package com.jobhubai.Service;

import com.jobhubai.Repository.ResumeRepo;
import com.jobhubai.Repository.UserRepo;
import com.jobhubai.dto.Response.ResumeResponse;
import com.jobhubai.entity.Resume;
import com.jobhubai.entity.User;
import com.jobhubai.enums.Role;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.UUID;

@Service
public class ResumeService {
    private static final long MAX_RESUME_BYTES = 10L * 1024 * 1024;
    private static final long MAX_IMAGE_BYTES = 5L * 1024 * 1024;

    private final UserRepo userRepo;
    private final ResumeRepo resumeRepo;
    private final Path rootLocation;

    public ResumeService(UserRepo userRepo, ResumeRepo resumeRepo) throws IOException {
        this.userRepo = userRepo;
        this.resumeRepo = resumeRepo;
        this.rootLocation = Path.of(System.getenv().getOrDefault("JOBHUB_UPLOAD_DIR", "Uploads"))
                .toAbsolutePath().normalize();
        Files.createDirectories(this.rootLocation);
    }

    @Transactional
    public Resume saveResume(MultipartFile file, String username) throws IOException {
        User user = requireUser(username);
        byte[] content = validatePdf(file);
        String generatedName = UUID.randomUUID() + ".pdf";
        Path destination = safePath(generatedName);
        Files.copy(new java.io.ByteArrayInputStream(content), destination, StandardCopyOption.REPLACE_EXISTING);

        Resume resume = resumeRepo.findByUser(user);
        String previousName = resume == null ? null : resume.getFileName();
        if (resume == null) {
            resume = new Resume();
            resume.setUser(user);
        }
        resume.setFileName(generatedName);
        resume.setOriginalFileName(safeOriginalName(file.getOriginalFilename()));
        resume.setFilePath(destination.toString());
        resume.setFileType("application/pdf");
        resume.setFileSizeBytes((long) content.length);
        try {
            Resume saved = resumeRepo.saveAndFlush(resume);
            if (previousName != null && !previousName.equals(generatedName)) {
                Files.deleteIfExists(safePath(previousName));
            }
            return saved;
        } catch (RuntimeException | IOException exception) {
            Files.deleteIfExists(destination);
            throw exception;
        }
    }

    @Transactional(readOnly = true)
    public ResumeResponse getResumeMetadata(String username) {
        return toResponse(findResume(username));
    }

    @Transactional(readOnly = true)
    public byte[] getResumeBytes(String username) throws IOException {
        Resume resume = findResume(username);
        return Files.readAllBytes(safePath(resume.getFileName()));
    }

    @Transactional(readOnly = true)
    public byte[] getResumeBytes(String username, String filename) throws IOException {
        Resume resume = resumeRepo.findByFileName(filename)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Resume not found"));
        if (!resume.getUser().getUsername().equals(username)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You cannot access this resume");
        }
        return Files.readAllBytes(safePath(resume.getFileName()));
    }

    @Transactional(readOnly = true)
    public Resume getResume(String username) {
        return findResume(username);
    }

    @Transactional
    public void deleteResume(String username) throws IOException {
        Resume resume = resumeRepo.findByUser(requireUser(username));
        if (resume == null) return;
        resumeRepo.delete(resume);
        Files.deleteIfExists(safePath(resume.getFileName()));
    }

    @Transactional
    public void updateResume(MultipartFile file, String username) throws IOException {
        saveResume(file, username);
    }

    /** Backwards-compatible image upload; image binaries stay outside the database. */
    public String saveFile(MultipartFile file, String fileType, String username) throws IOException {
        requireUser(username);
        if (!"image".equalsIgnoreCase(fileType)) {
            return saveResume(file, username).getFileName();
        }
        if (file == null || file.isEmpty() || file.getSize() > MAX_IMAGE_BYTES) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image must be non-empty and at most 5 MB");
        }
        String extension = extension(file.getOriginalFilename());
        if (!extension.equals("jpg") && !extension.equals("jpeg")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only JPG images are supported");
        }
        String generatedName = UUID.randomUUID() + "." + extension;
        Files.copy(file.getInputStream(), safePath(generatedName), StandardCopyOption.REPLACE_EXISTING);
        return generatedName;
    }

    private Resume findResume(String username) {
        User user = requireUser(username);
        Resume resume = resumeRepo.findByUser(user);
        if (resume == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Resume not found");
        return resume;
    }

    private User requireUser(String username) {
        User user = userRepo.findByUsername(username);
        if (user == null) throw new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found");
        if (user.getRole() != Role.EMPLOYEE) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Candidate access required");
        }
        return user;
    }

    private byte[] validatePdf(MultipartFile file) throws IOException {
        if (file == null || file.isEmpty() || file.getSize() > MAX_RESUME_BYTES) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "PDF must be non-empty and at most 10 MB");
        }
        if (!extension(file.getOriginalFilename()).equals("pdf")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Only PDF resumes are supported");
        }
        byte[] content = file.getBytes();
        if (content.length < 5 || content[0] != '%' || content[1] != 'P'
                || content[2] != 'D' || content[3] != 'F' || content[4] != '-') {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Uploaded file is not a valid PDF");
        }
        return content;
    }

    private Path safePath(String fileName) {
        Path resolved = rootLocation.resolve(fileName).normalize();
        if (!resolved.startsWith(rootLocation)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid file name");
        }
        return resolved;
    }

    private String extension(String filename) {
        if (filename == null || filename.lastIndexOf('.') < 0 || filename.endsWith(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
    }

    private String safeOriginalName(String filename) {
        if (filename == null || filename.isBlank()) return "resume.pdf";
        String leaf = Path.of(filename.replace('\\', '/')).getFileName().toString();
        return leaf.replaceAll("[\\r\\n\"]", "_");
    }

    private ResumeResponse toResponse(Resume resume) {
        return ResumeResponse.builder()
                .id(resume.getId())
                .fileName(resume.getFileName())
                .originalFileName(resume.getOriginalFileName())
                .fileType(resume.getFileType())
                .fileSizeBytes(resume.getFileSizeBytes())
                .uploadedAt(resume.getUpdatedAt() == null ? resume.getCreatedAt() : resume.getUpdatedAt())
                .downloadUrl("/api/files/resume")
                .build();
    }
}
