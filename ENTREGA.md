# Entrega Práctica React - Consumo de API

## Datos del Estudiante
**Nombre:** [Alejandro Alonso]  
**Rama:** feature/listar-usuarios  
**Fecha:** 15 de octubre de 2025

## Configuración de la API
**URL de la API:** https://pokeapi.co/api/v2/pokemon?limit=20  

**Nota:** Se utilizó la API pública de Pokémon para la demostración.
Los datos se transforman para mostrar:
- ID: Número del Pokémon
- Nombre: Nombre del Pokémon
- Email: Generado como `[nombre]@pokemon.com`

## Instrucciones para ejecutar

1. Clonar el repositorio:
```bash
git clone https://github.com/draak3n/react-lab.git
cd react-lab
git checkout feature/listar-usuarios
```

2. Instalar dependencias y ejecutar:
```bash
cd frontend
npm install
npm run dev
```

3. Abrir en el navegador: http://localhost:5173

## Descripción de la implementación

### Tecnologías utilizadas
- **React 18** con Hooks (useState, useEffect)
- **Vite** como build tool
- **CSS3** con gradientes y animaciones

### Características implementadas
- Consumo de API REST mediante `fetch`
- Manejo de estados: loading, error y datos
- Tabla responsive que muestra ID, Nombre y Email
- Diseño moderno con:
  - Fondo degradado morado/violeta
  - Tabla con efectos hover
  - Animaciones suaves
  - Sombras y transiciones

### Estructura del código
- `App.jsx`: Componente principal con lógica de fetch
- `App.css`: Estilos personalizados con gradientes
- Transformación de datos de la API al formato requerido (id, nombre, email)

## Desafíos resueltos
- Inicialmente se intentó conectar con API local en puerto 8080
- Solución: Migración a API pública de Pokémon (https://pokeapi.co)
- Transformación de estructura de datos para cumplir requisitos del examen

## Capturas
La aplicación muestra una tabla con 20 Pokémon en formato de usuarios.