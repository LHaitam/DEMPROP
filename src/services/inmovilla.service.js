import axios from "axios";
import qs from "qs";

export async function callInmovilla(processes = []) {
  const data = {
    numagencia: process.env.NUMAGENCIA,
    addnumagencia: process.env.ADDNUMAGENCIA,
    password: process.env.PASSWORD,
    idioma: process.env.IDIOMA,
    json: 1,
  };

  processes.forEach((p, i) => {
    data[`procesos[${i}][tipo]`] = p.tipo;
    data[`procesos[${i}][posinicial]`] = p.posinicial;
    data[`procesos[${i}][numelementos]`] = p.numelementos;
    data[`procesos[${i}][where]`] = p.where || "";
    data[`procesos[${i}][orden]`] = p.orden || "";
  });

  const response = await axios.post(
    process.env.INMOVILLA_URL,
    qs.stringify(data),
    {
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      timeout: 15000,
    }
  );

  return response.data;
}
