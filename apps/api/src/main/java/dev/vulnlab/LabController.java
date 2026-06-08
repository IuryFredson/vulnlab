package dev.vulnlab;

import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@CrossOrigin(origins = "${WEB_ORIGIN:http://localhost:5173}")
@RequestMapping("/api/labs")
class LabController {
  private final JdbcTemplate jdbcTemplate;

  LabController(JdbcTemplate jdbcTemplate) {
    this.jdbcTemplate = jdbcTemplate;
  }

  @GetMapping("/health")
  Map<String, String> health() {
    return Map.of("status", "ok");
  }

  @GetMapping("/sql/vulnerable")
  List<Map<String, Object>> vulnerableSql(@RequestParam(defaultValue = "") String query) {
    String sql = "select username, display_name, role from lab_users where username like '%" + query + "%'";
    return jdbcTemplate.queryForList(sql);
  }

  @GetMapping("/sql/secure")
  List<Map<String, Object>> secureSql(@RequestParam(defaultValue = "") String query) {
    return jdbcTemplate.queryForList(
        "select username, display_name, role from lab_users where username like ?",
        "%" + query + "%");
  }

  @PostMapping("/xss/vulnerable")
  Map<String, String> vulnerableXss(@RequestBody CommentRequest request) {
    jdbcTemplate.update("insert into comments (content) values (?)", request.content());
    return Map.of("renderMode", "rawHtml", "content", request.content());
  }

  @PostMapping("/xss/secure")
  Map<String, String> secureXss(@RequestBody CommentRequest request) {
    jdbcTemplate.update("insert into comments (content) values (?)", request.content());
    return Map.of("renderMode", "escapedText", "content", escapeHtml(request.content()));
  }

  @PostMapping("/auth/vulnerable/admin-report")
  Map<String, String> vulnerableAuth(@RequestBody AuthRequest request) {
    if (!"ADMIN".equalsIgnoreCase(request.role())) {
      throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Admin role required");
    }
    return Map.of("status", "granted", "message", "Client-provided role was trusted.");
  }

  @PostMapping("/auth/secure/admin-report")
  ResponseEntity<Map<String, String>> secureAuth(@RequestBody AuthRequest request) {
    String serverRole = jdbcTemplate.query(
        "select role from lab_users where username = ?",
        rs -> rs.next() ? rs.getString("role") : null,
        request.username());

    if (!"ADMIN".equalsIgnoreCase(serverRole)) {
      return ResponseEntity.status(HttpStatus.FORBIDDEN)
          .body(Map.of("status", "denied", "message", "Server-side role check rejected the request."));
    }

    return ResponseEntity.ok(Map.of("status", "granted", "message", "Server-side role check passed."));
  }

  private static String escapeHtml(String value) {
    return value
        .replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace("\"", "&quot;")
        .replace("'", "&#39;");
  }

  record CommentRequest(String content) {}

  record AuthRequest(String username, String role) {}
}
