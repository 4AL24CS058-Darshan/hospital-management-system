package com.example.hospital.exception;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>> handleNotFound(ResourceNotFoundException ex) { return body(HttpStatus.NOT_FOUND, ex.getMessage()); }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> errors = ex.getBindingResult().getFieldErrors().stream().collect(Collectors.toMap(
            e -> e.getField(), e -> e.getDefaultMessage(), (a, b) -> a, LinkedHashMap::new));
        Map<String, Object> response = base(HttpStatus.BAD_REQUEST); response.put("message", "Validation failed"); response.put("errors", errors);
        return ResponseEntity.badRequest().body(response);
    }
    @ExceptionHandler({IllegalArgumentException.class, MethodArgumentTypeMismatchException.class})
    public ResponseEntity<Map<String, Object>> handleBadRequest(Exception ex) { return body(HttpStatus.BAD_REQUEST, ex.getMessage() == null ? "Invalid request parameter" : ex.getMessage()); }
    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, Object>> handleUnreadable(HttpMessageNotReadableException ex) { return body(HttpStatus.BAD_REQUEST, "Invalid request body or date. Use admissionDate format YYYY-MM-DD."); }
    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>> handleOther(Exception ex) { return body(HttpStatus.INTERNAL_SERVER_ERROR, "An unexpected server error occurred"); }
    private ResponseEntity<Map<String, Object>> body(HttpStatus status, String message) { Map<String, Object> response = base(status); response.put("message", message); return ResponseEntity.status(status).body(response); }
    private Map<String, Object> base(HttpStatus status) { Map<String, Object> map = new LinkedHashMap<>(); map.put("timestamp", LocalDateTime.now().toString()); map.put("status", status.value()); map.put("error", status.getReasonPhrase()); return map; }
}
