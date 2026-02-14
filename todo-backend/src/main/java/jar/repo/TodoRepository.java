package jar.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import jar.model.Todo;

public interface TodoRepository extends JpaRepository<Todo, Long> {
}