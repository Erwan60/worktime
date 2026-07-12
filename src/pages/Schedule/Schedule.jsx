import { useState, useEffect } from "react";
import "./Schedule.css";

function Schedule() {
  const [works, setWorks] = useState(() => {
    const savedWorks = localStorage.getItem("worktimes");

    return savedWorks ? JSON.parse(savedWorks) : [];
  });

  const [form, setForm] = useState({
    date: "",
    start: "",
    end: "",
    break: "",
  });

  // Sauvegarde automatique

  useEffect(() => {
    localStorage.setItem("worktimes", JSON.stringify(works));
  }, [works]);

  // Modification des champs

  function handleChange(e) {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  }

  // Calcul des heures travaillées

  function calculateHours() {
    const start = new Date(`2026-01-01T${form.start}`);

    const end = new Date(`2026-01-01T${form.end}`);

    let hours = (end - start) / 1000 / 60 / 60;

    // Retrait de la pause

    hours -= Number(form.break || 0) / 60;

    return hours.toFixed(2);
  }

  // Ajouter une journée

  function addWork() {
    if (!form.date || !form.start || !form.end) {
      alert("Veuillez remplir tous les champs");

      return;
    }

    const newWork = {
      ...form,

      hours: calculateHours(),
    };

    setWorks([...works, newWork]);

    setForm({
      date: "",
      start: "",
      end: "",
      break: "",
    });
  }

  // Total des heures

  function totalHours() {
    let total = 0;

    works.forEach((work) => {
      total += Number(work.hours);
    });

    return total.toFixed(2);
  }

  return (
    <div className="schedule">
      <h1>📅 Mes horaires</h1>

      <div className="total-box">
        <h2>⏱ Total travaillé : {totalHours()} heures</h2>
      </div>

      <div className="form">
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
        />

        <input
          type="time"
          name="start"
          value={form.start}
          onChange={handleChange}
        />

        <input
          type="time"
          name="end"
          value={form.end}
          onChange={handleChange}
        />

        <input
          type="number"
          placeholder="Pause (minutes)"
          name="break"
          value={form.break}
          onChange={handleChange}
        />

        <button onClick={addWork}>Ajouter</button>
      </div>

      <h2>Historique</h2>

      {works.map((work, index) => (
        <div className="work-card" key={index}>
          <p>📅 Date : {work.date}</p>

          <p>
            🕘 Horaires : {work.start} → {work.end}
          </p>

          <p>☕ Pause : {work.break} minutes</p>

          <p>⏱ Total : {work.hours} heures</p>
        </div>
      ))}
    </div>
  );
}

export default Schedule;
