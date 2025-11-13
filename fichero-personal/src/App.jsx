import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { Checkbox } from "primereact/checkbox";
import { Button } from "primereact/button";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tarjeta" element={<Tarjeta />} />
        <Route path="/personas" element={<Personas />} />
      </Routes>
    </Router>
  );
}

function Home() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Link to="/tarjeta">
        <Button label="Ir al formulario" className="p-4 text-xl" />
      </Link>
    </div>
  );
}

function Tarjeta() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [color, setColor] = useState(null);
  const [acepto, setAcepto] = useState(false);
  const [errors, setErrors] = useState({});

  const toast = useRef(null);
  const navigate = useNavigate();

  const colores = [
    { label: "Rojo", value: "rojo" },
    { label: "Verde", value: "verde" },
    { label: "Azul", value: "azul" }
  ];

  const validate = () => {
    let errs = {};
    if (!nombre.trim()) errs.nombre = "El nombre es obligatorio";
    if (!email.includes("@")==true || !email.includes(".")) errs.email = "Email inválido";
    if (!color) errs.color = "Selecciona un color";
    if (!acepto) errs.acepto = "Debes aceptar términos";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleGuardar = async () => {
    if (!validate()) return;

    const confirm = await Swal.fire({
      title: "¿Confirmar envío?",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Sí, guardar",
      cancelButtonText: "Cancelar"
    });

    if (confirm.isConfirmed) {
      const persona = { nombre, email, color, acepto };
      const stored = JSON.parse(localStorage.getItem("personas")) || [];
      stored.push(persona);
      localStorage.setItem("personas", JSON.stringify(stored));

      toast.current.show({ severity: "success", summary: "Guardado", detail: "Datos guardados correctamente" });
    }
  };

  const limpiar = () => {
    setNombre("");
    setEmail("");
    setColor(null);
    setAcepto(false);
    setErrors({});
  };

  const isValid = nombre && email.includes("@") && email.includes(".") && color && acepto;

  return (
    <div className="flex items-center justify-center h-screen p-4">
      <Toast ref={toast} />
      <Card className="p-6 w-full max-w-md space-y-4">
        <h2 className="text-2xl font-bold mb-2">Formulario</h2>

        <div>
          <label>Nombre</label>
          <InputText className="w-full" value={nombre} onChange={e => setNombre(e.target.value)} />
          {errors.nombre && <p className="text-red-500 text-sm">{errors.nombre}</p>}
        </div>

        <div>
          <label>Email</label>
          <InputText className="w-full" value={email} onChange={e => setEmail(e.target.value)} />
          {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
        </div>

        <div>
          <label>Color favorito</label>
          <Dropdown className="w-full" value={color} options={colores} onChange={e => setColor(e.value)} />
          {errors.color && <p className="text-red-500 text-sm">{errors.color}</p>}
        </div>

        <div className="flex items-center space-x-2">
          <Checkbox checked={acepto} onChange={e => setAcepto(e.checked)} />
          <label>Acepto términos</label>
        </div>
        {errors.acepto && <p className="text-red-500 text-sm">{errors.acepto}</p>}

        <div className="flex gap-2 mt-4">
          <Button label="Guardar" disabled={!isValid} onClick={handleGuardar} />
          <Button label="Limpiar" severity="secondary" onClick={limpiar} />
        </div>

        <div className="mt-4">
          <Button label="Ver personas" onClick={() => navigate("/personas")} />
        </div>
      </Card>
    </div>
  );
}

function Personas() {
  const [lista, setLista] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("personas")) || [];
    setLista(stored);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Listado de Personas</h2>
      <Link to="/"><Button className="mb-4" label="Volver" /></Link>

      <ul className="space-y-2">
        {lista.map((p, i) => (
          <li key={i} className="p-2 border rounded">
            <p><b>Nombre:</b> {p.nombre}</p>
            <p><b>Email:</b> {p.email}</p>
            <p><b>Color:</b> {p.color}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
