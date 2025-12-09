import React from "react";

const Filters = ({ filters, setFilters }) => {
  return (
    <div className="filters">
      <input
        type="text"
        placeholder="Buscar por fecha, lugar, tipo..."
        value={filters.texto}
        onChange={(e) =>
          setFilters((f) => ({ ...f, texto: e.target.value }))
        }
      />

      <select
        value={filters.dificultad}
        onChange={(e) =>
          setFilters((f) => ({ ...f, dificultad: e.target.value }))
        }
      >
        <option>Todas</option>
        <option>Baja</option>
        <option>Media</option>
        <option>Alta</option>
      </select>

      <select
        value={filters.tipo}
        onChange={(e) =>
          setFilters((f) => ({ ...f, tipo: e.target.value }))
        }
      >
        <option>Todos</option>
        <option>Recreativa</option>
        <option>Deportiva</option>
        <option>Competencia</option>
      </select>
    </div>
  );
};

export default Filters;
