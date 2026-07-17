// ============================================
// ENTIDAD: Empresa
// Informacion de la empresa que publica vacantes
// ============================================

export interface Empresa {
  id: string;
  usuarioId: string;
  razonSocial: string;
  nit?: string;
  sectorIndustrial?: string;
  tamanoEmpresa?: 'pequeña' | 'mediana' | 'grande';
  sitioWeb?: string;
  descripcion?: string;
  logoUrl?: string;
  direccion?: string;
  ciudad?: string;
  pais: string;
  telefonoEmpresa?: string;
  verificada: boolean;

  createdAt: Date;
  updatedAt: Date;
}

export interface CrearEmpresaDTO {
  usuarioId: string;
  razonSocial: string;
  nit?: string;
  sectorIndustrial?: string;
  tamanoEmpresa?: 'pequeña' | 'mediana' | 'grande';
  sitioWeb?: string;
  descripcion?: string;
  logoUrl?: string;
  direccion?: string;
  ciudad?: string;
  pais?: string;
  telefonoEmpresa?: string;
}
