import { DeseoListProps } from "../types";
import DeseoItem from "./DeseoItem";
import "../App.css";

export default function DeseoList({ ListaDeseos, onHechoChange }: DeseoListProps) {
  const deseosNoRealizados = ListaDeseos.reduce(
    (acc, deseo) => acc + (!deseo.hecho ? 1 : 0), 
    0
  );

  return (
    <>
      <h1>
        Lista deseos {deseosNoRealizados === 0 ? "realizados" : ""}
      </h1>
      <ul className="Deseo-lista">
        {ListaDeseos.map((deseo, index) => (
          <DeseoItem
            onHechoChange={(hecho) => onHechoChange(hecho, index)}
            Deseo={deseo}
            key={index}
          />
        ))}
      </ul>
      <h3>fin</h3>
    </>
  );
}
