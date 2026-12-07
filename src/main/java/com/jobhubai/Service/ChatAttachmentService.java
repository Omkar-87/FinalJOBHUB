package com.jobhubai.Service;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.CharacterCodingException;
import java.nio.charset.CodingErrorAction;
import java.nio.charset.StandardCharsets;
import java.util.Locale;
import java.util.Set;

@Service
public class ChatAttachmentService {
    private static final long MAX_BYTES = 5L * 1024 * 1024;
    private static final int MAX_PDF_PAGES = 20;
    private static final int MAX_TEXT_CHARS = 30_000;

    public ExtractedAttachment extract(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Choose a file to attach");
        }
        if (file.getSize() > MAX_BYTES) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Attachments must be 5 MB or smaller");
        }
        String originalName = file.getOriginalFilename() == null ? "" : file.getOriginalFilename();
        int dot = originalName.lastIndexOf('.');
        String extension = dot < 0 ? "" : originalName.substring(dot + 1).toLowerCase(Locale.ROOT);
        if (!Set.of("pdf", "txt", "md").contains(extension)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Attach a PDF, TXT, or MD file");
        }

        try {
            byte[] bytes = file.getBytes();
            String text;
            if ("pdf".equals(extension)) {
                if (bytes.length < 5 || !new String(bytes, 0, 5, StandardCharsets.US_ASCII).equals("%PDF-")) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The selected file is not a valid PDF");
                }
                try (PDDocument document = Loader.loadPDF(bytes)) {
                    if (document.getNumberOfPages() > MAX_PDF_PAGES) {
                        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "PDF files can contain up to 20 pages");
                    }
                    text = new PDFTextStripper().getText(document);
                }
            } else {
                try {
                    text = StandardCharsets.UTF_8.newDecoder()
                            .onMalformedInput(CodingErrorAction.REPORT)
                            .onUnmappableCharacter(CodingErrorAction.REPORT)
                            .decode(ByteBuffer.wrap(bytes)).toString();
                } catch (CharacterCodingException ex) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The selected text file is not valid UTF-8");
                }
                if (text.indexOf('\u0000') >= 0) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "The selected text file is not plain text");
                }
            }
            if (text.isBlank()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "No readable text was found in the attachment");
            }
            if (text.length() > MAX_TEXT_CHARS) text = text.substring(0, MAX_TEXT_CHARS);
            String safeName = originalName.replaceAll("[\\r\\n]", "").replaceAll("[^\\p{L}\\p{N}._ -]", "_");
            safeName = safeName.substring(0, Math.min(safeName.length(), 160));
            return new ExtractedAttachment(text, safeName.isBlank() ? "attachment" : safeName);
        } catch (IOException ex) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Could not read the attachment");
        }
    }

    public record ExtractedAttachment(String text, String filename) { }
}
