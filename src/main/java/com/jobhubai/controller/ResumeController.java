package com.jobhubai.controller;

import com.jobhubai.Service.ResumeService;
import com.jobhubai.dto.Response.ResumeResponse;
import com.jobhubai.entity.Resume;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/files")
@RequiredArgsConstructor
public class ResumeController {
    private final ResumeService resumeService;

    @PostMapping("/resume")
    public ResumeResponse uploadResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        return toResponse(resumeService.saveResume(file, authentication.getName()));
    }

    @PostMapping("/upload/resume")
    public ResponseEntity<String> uploadResumeLegacy(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        return ResponseEntity.ok(resumeService.saveResume(file, authentication.getName()).getFileName());
    }

    @PostMapping("/upload/image")
    public ResponseEntity<String> uploadImage(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        return ResponseEntity.ok(resumeService.saveFile(file, "image", authentication.getName()));
    }

    @GetMapping("/resume/metadata")
    public ResumeResponse getResumeMetadata(Authentication authentication) {
        return resumeService.getResumeMetadata(authentication.getName());
    }

    @GetMapping("/resume")
    public ResponseEntity<ByteArrayResource> downloadMyResume(Authentication authentication) throws IOException {
        Resume resume = resumeService.getResume(authentication.getName());
        return pdfResponse(resume, resumeService.getResumeBytes(authentication.getName()), true);
    }

    @GetMapping("/resume/view")
    public ResponseEntity<ByteArrayResource> viewMyResume(Authentication authentication) throws IOException {
        Resume resume = resumeService.getResume(authentication.getName());
        return pdfResponse(resume, resumeService.getResumeBytes(authentication.getName()), false);
    }

    @GetMapping("/download/getresume/{filename}")
    public ResponseEntity<ByteArrayResource> downloadResume(
            @PathVariable String filename,
            Authentication authentication) throws IOException {
        Resume resume = resumeService.getResume(authentication.getName());
        byte[] fileData = resumeService.getResumeBytes(authentication.getName(), filename);
        if (!resume.getFileName().equals(filename)) return ResponseEntity.notFound().build();
        return pdfResponse(resume, fileData, true);
    }

    @PutMapping("/resume")
    public ResumeResponse replaceResume(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        return toResponse(resumeService.saveResume(file, authentication.getName()));
    }

    @PutMapping("/update/resume")
    public ResponseEntity<String> replaceResumeLegacy(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) throws IOException {
        return ResponseEntity.ok(resumeService.saveResume(file, authentication.getName()).getFileName());
    }

    @DeleteMapping({"/resume", "/delete/resume"})
    public ResponseEntity<Void> deleteResume(Authentication authentication) throws IOException {
        resumeService.deleteResume(authentication.getName());
        return ResponseEntity.noContent().build();
    }

    private ResponseEntity<ByteArrayResource> pdfResponse(Resume resume, byte[] bytes, boolean attachment) {
        String downloadName = resume.getOriginalFileName() == null ? "resume.pdf" : resume.getOriginalFileName();
        ContentDisposition disposition = attachment
                ? ContentDisposition.attachment().filename(downloadName, StandardCharsets.UTF_8).build()
                : ContentDisposition.inline().filename(downloadName, StandardCharsets.UTF_8).build();
        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .contentLength(bytes.length)
                .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
                .body(new ByteArrayResource(bytes));
    }

    private ResumeResponse toResponse(Resume resume) {
        return ResumeResponse.builder()
                .id(resume.getId())
                .fileName(resume.getFileName())
                .originalFileName(resume.getOriginalFileName())
                .fileType(resume.getFileType())
                .fileSizeBytes(resume.getFileSizeBytes())
                .uploadedAt(resume.getCreatedAt())
                .downloadUrl("/api/files/resume")
                .build();
    }
}
