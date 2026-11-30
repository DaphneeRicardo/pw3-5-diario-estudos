import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { DiarioEstudosService } from '../../services/diario-estudos-service';
import { StatusEnum, Tarefa } from '../../models/tarefa';
import { mensagemDeErro } from '../../utils/erro';

@Component({
  selector: 'app-formulario-tarefa',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './formulario-tarefa.html',
  styleUrl: './formulario-tarefa.css'
})
export class FormularioTarefa implements OnInit {

  private fb = inject(FormBuilder);
  private service = inject(DiarioEstudosService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  id: number | null = null;
  salvando = false;
  erro = '';

  form = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
    materia: ['', [Validators.required, Validators.maxLength(255)]],
    dataEntrega: ['', [Validators.required]],
    status: [StatusEnum.PENDENTE, [Validators.required]]
  });

  get editando(): boolean {
    return this.id !== null;
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = Number(idParam);
      this.service.buscarTarefa(this.id).subscribe({
        next: (tarefa) => {
          this.form.patchValue({
            titulo: tarefa.titulo,
            materia: tarefa.materia,
            // formato aceito pelo input datetime-local: yyyy-MM-ddTHH:mm
            dataEntrega: tarefa.dataEntrega?.substring(0, 16) ?? '',
            status: tarefa.status
          });
        },
        error: (erro) => {
          this.erro = mensagemDeErro(erro, 'Não foi possível carregar a tarefa.');
        }
      });
    }
  }

  campoInvalido(nome: 'titulo' | 'materia' | 'dataEntrega'): boolean {
    const c = this.form.controls[nome];
    return c.invalid && (c.touched || c.dirty);
  }

  salvar(): void {
    this.erro = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valores = this.form.getRawValue();
    const tarefa = {
      titulo: valores.titulo.trim(),
      materia: valores.materia.trim(),
      dataEntrega: valores.dataEntrega,
      status: valores.status
    } as Tarefa; // a prioridade é calculada pelo backend

    const requisicao = this.editando
      ? this.service.atualizarTarefa(this.id!, tarefa)
      : this.service.cadastrarTarefa(tarefa);

    this.salvando = true;
    requisicao.subscribe({
      next: () => {
        const mensagem = this.editando
          ? 'Tarefa atualizada com sucesso!'
          : 'Tarefa cadastrada com sucesso!';
        this.router.navigate(['/'], { state: { mensagem } });
      },
      error: (erro) => {
        console.error('Erro ao salvar tarefa:', erro);
        this.erro = mensagemDeErro(erro, 'Não foi possível salvar a tarefa.');
        this.salvando = false;
      }
    });
  }
}
