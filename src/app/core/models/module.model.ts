export interface AppModule {
  id: string;      // M1, M2...
  title: string;   // Gestión de Incorporación
  subtitle: string; // Excretos, Escalafón...
  count: number;   // El número que sale en el círculo (ej. 110)
  icon: string;    // Nombre del icono o ruta
  color: 'blue' | 'teal' | 'navy'; // Variaciones de color si las hay
}