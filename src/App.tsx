import { useState } from "react";
import AddDeseo from "./addDeseo/AddDeseo";
import DeseoList from "./Listadeseos/DeseoList";
import { Deseo } from "./types";

import "./App.css";

const estadoInicial: Deseo[] = [
  { titulo: "ir a a Luna", hecho: false, fecha: Date.now() },
  { titulo: "ir al quiropráctico", hecho: true, fecha: Date.now() },
  { titulo: "unas nike nuevas", hecho: false, fecha: Date.now() },
];

export default function App() {
  const [Deseos, setDeseos] = useState<Deseo[]>(estadoInicial);

  function onHechoChange(hecho: boolean, index: number): void {
    const antDeseos = [...Deseos];
    antDeseos[index].hecho = hecho;
    setDeseos(antDeseos);
  }

  const agregardeseo = (a: string): void => {
    setDeseos((w) => [...w, { titulo: a, hecho: false, fecha: Date.now() }]);
  };

  return (
    <>
      <div>
        <h1>Mi lista de deseos 2025/26</h1>
        <AddDeseo onNewDeseo={agregardeseo} />
        <DeseoList ListaDeseos={Deseos} onHechoChange={onHechoChange} />
        <button
          id="Carlos"
          className="Deseo-clear"
          onClick={() => setDeseos(Deseos.filter((b) => !b.hecho))}
        >
          Limpiar deseos
        </button>
      </div>
    </>
  );
}
