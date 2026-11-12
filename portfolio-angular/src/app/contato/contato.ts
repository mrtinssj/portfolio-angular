import { Component, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ContatoService } from '../contato.service';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-contato',
  standalone: true,

  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ],

  templateUrl: './contato.html',
  styleUrl: './contato.css',
})
export class Contato {

  private fb = inject(FormBuilder);
  private service = inject(ContatoService);

  enviando = false;
  sucesso = '';
  erro = '';

  form = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    mensagem: ['', [Validators.required, Validators.minLength(10)]],
  });

  onSubmit() {

    this.sucesso = '';
    this.erro = '';

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.enviando = true;

    this.service.enviar({
      nome: this.form.value.nome ?? '',
      email: this.form.value.email ?? '',
      mensagem: this.form.value.mensagem ?? ''
    }).subscribe({

      next: (resp) => {
        console.log('RESPOSTA DA API:', resp);

        this.sucesso = resp.mensagem;
        this.form.reset();
        this.enviando = false;
      },

      error: (err: HttpErrorResponse) => {
        console.error('ERRO DA API:', err);

        if (err.error?.erros && Array.isArray(err.error.erros)) {
          this.erro = err.error.erros.join(' ');
        } else {
          this.erro = 'Não foi possível enviar, tente novamente.';
        }

        this.enviando = false;
      },

    });
  }
}