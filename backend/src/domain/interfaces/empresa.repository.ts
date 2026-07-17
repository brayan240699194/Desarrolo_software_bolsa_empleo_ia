// ============================================
// PUERTO DE SALIDA: Repositorio de Empresas
// Operaciones de persistencia para empresas
// ============================================

import { Empresa, CrearEmpresaDTO } from '../entities/empresa.entity';

export interface IEmpresaRepository {
  findById(id: string): Promise<Empresa | null>;
  findByUsuarioId(usuarioId: string): Promise<Empresa | null>;
  crear(datos: CrearEmpresaDTO): Promise<Empresa>;
  actualizar(id: string, datos: Partial<Empresa>): Promise<Empresa>;
  listar(filtros?: { sector?: string; ciudad?: string }): Promise<Empresa[]>;
  eliminar(id: string): Promise<boolean>;
}
