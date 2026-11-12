import { Component, inject, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProjetoService, Projeto } from '../projeto.service';

@Component({
  selector: 'app-gestao',
  imports: [ReactiveFormsModule],
  templateUrl: './gestao.html',
  styleUrl: './gestao.css'
})
export class Gestao implements OnInit {

  private service = inject(ProjetoService);

  // Lista de projetos
  projetos: Projeto[] = [];
  carregando = true;
  erro = '';

  // Controle de edição
  editandoId: number | null = null;
  salvando = false;

  // Formulário
  form = new FormGroup({
    nome: new FormControl('', [
      Validators.required,
      Validators.minLength(3)
    ]),

    descricao: new FormControl(''),

    tecnologias: new FormControl(''),

    link_github: new FormControl(''),

    ano: new FormControl('2026', [
      Validators.required
    ]),

    status: new FormControl('rascunho', [
      Validators.required
    ])
  });

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando = true;

    this.service.listar().subscribe({
      next: (lista) => {
        this.projetos = lista;
        this.carregando = false;
      },

      error: () => {
        this.erro = 'Nao foi possivel carregar os projetos.';
        this.carregando = false;
      }
    });
  }

  // Edita um projeto existente
  editar(p: Projeto) {
    this.editandoId = p.id ?? null;

    this.form.patchValue({
      nome: p.nome,
      descricao: p.descricao,
      tecnologias: p.tecnologias,
      link_github: p.link_github,
      ano: p.ano,
      status: p.status
    });
  }

  salvar() {

    // Verifica se o formulário é válido
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.salvando = true;
    this.erro = '';

    // Mantido exatamente no padrão pedido pelo professor
    const dados = this.form.value as Projeto;

    // Se estiver editando, faz PUT.
    // Se for novo, faz POST.
    const requisicao = this.editandoId
      ? this.service.atualizar(this.editandoId, dados)
      : this.service.criar(dados);

    requisicao.subscribe({

      next: () => {

        // Libera o botão
        this.salvando = false;

        // Limpa o formulário
        this.form.reset({
          nome: '',
          descricao: '',
          tecnologias: '',
          link_github: '',
          ano: '2026',
          status: 'rascunho'
        });

        // Volta para modo de adição
        this.editandoId = null;

        // Atualiza a lista
        this.carregar();
      },

      error: () => {

        this.salvando = false;

        this.erro = 'Nao foi possivel salvar. Tente de novo.';
      }
    });
  }

  excluir(p: Projeto) {

    if (!p.id) {
      return;
    }

    if (!confirm(
      `Excluir o projeto "${p.nome}"? Esta acao nao pode ser desfeita.`
    )) {
      return;
    }

    this.service.excluir(p.id).subscribe({

      next: () => {
        this.projetos = this.projetos.filter(
          x => x.id !== p.id
        );
      },

      error: () => {
        this.erro = 'Nao foi possivel excluir. Tente de novo.';
      }
    });
  }
}