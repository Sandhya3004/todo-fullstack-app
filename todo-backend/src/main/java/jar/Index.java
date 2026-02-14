package jar;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jar.dto.D;

@RestController
@RequestMapping("/")
public class Index {

    @GetMapping()
    public D m() {
        return new D();
    }

    @GetMapping("/t")
    public ResponseEntity<D> m2() {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body(new D());
    }
}