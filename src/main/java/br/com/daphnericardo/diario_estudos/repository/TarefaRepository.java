package br.com.daphnericardo.diario_estudos.repository;

import br.com.daphnericardo.diario_estudos.entity.Tarefa;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {
}
