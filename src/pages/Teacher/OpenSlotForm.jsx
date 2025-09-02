import { useState, useEffect } from 'react';
import axios from '../../utils/axios';

export default function OpenSlotForm({ onCreated }) {
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({ title:'', subjectId:'', deadline:'' });

  /* fetch subjects the teacher handles */
  useEffect(() => {
    (async () => {
      const { data } = await axios.get('/api/teacher/my-subjects'); // small helper you can expose
      setSubjects(data);
    })();
  }, []);

  const submit = async e => {
    e.preventDefault();
    const { data } = await axios.post('/api/teacher/slots', form);
    onCreated(data);
    setForm({ title:'', subjectId:'', deadline:'' });
  };

  return (
    <form onSubmit={submit} className="mb-4 flex gap-3">
      <input value={form.title} placeholder="Title"
             onChange={e => setForm({ ...form, title:e.target.value })}
             className="border p-2 flex-1" required/>
      <select value={form.subjectId}
              onChange={e => setForm({ ...form, subjectId:e.target.value })}
              className="border p-2" required>
        <option value="">Subject</option>
        {subjects.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
      </select>
      <input type="date" value={form.deadline}
             onChange={e => setForm({ ...form, deadline:e.target.value })}
             className="border p-2"/>
      <button className="bg-green-600 text-white px-4">Open</button>
    </form>
  );
}
