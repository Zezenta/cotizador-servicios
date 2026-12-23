import { useEffect, useState } from 'react'

// Igual que useState, pero guarda el valor en localStorage y lo recupera al recargar la página
export function useLocalStorage(clave, inicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = localStorage.getItem(clave)
      return guardado !== null ? JSON.parse(guardado) : inicial
    } catch {
      return inicial // si el dato guardado está dañado, se empieza de cero
    }
  })
  useEffect(() => {
    localStorage.setItem(clave, JSON.stringify(valor))
  }, [clave, valor])
  return [valor, setValor]
}
