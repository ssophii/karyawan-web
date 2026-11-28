import { useEffect, useState } from "react";
import { karyawanApi, divisiApi } from "./api";

const initialState = {
    kode: "",
    nama: "",
    jabatan: "",
    divisi_id: "",
};

export default function App() {
    const [items, setItems] = useState([]);
    const [divisi, setDivisi] = useState([]);
    const [form, setForm] = useState(initialState);
    const [editId, setEditId] = useState(null);
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(true);
    const [pesan, setPesan] = useState("");
    const [halaman, setHalaman] = useState(1);                            // nomor halaman (ANGKA)
    const [meta, setMeta] = useState({ current_page: 1, last_page: 1 });  // info dari server
    const [inputCari, setInputCari] = useState("");                       // yang sedang diketik
    const [cari, setCari] = useState("");                                 // yang dipakai memanggil API

    async function fetchData() {
        try {
            setLoading(true);
            const body = await karyawanApi.list({ page: halaman, cari });
            setItems(body.data);
            setMeta(body.meta);
        } catch (error) {
            setPesan(error.message);
        } finally {
            setLoading(false);
        }
    }

    // Divisi cukup diambil SEKALI
    useEffect(() => {
        divisiApi.list()
            .then((body) => setDivisi(body.data))
            .catch((error) => setPesan(error.message));
    }, []);

    // Karyawan diambil ulang setiap halaman atau kata cari berubah
    useEffect(() => {
        fetchData();
    }, [halaman, cari]);

    function onCari(e) {
        e.preventDefault();
        setHalaman(1);              // pencarian selalu mulai dari halaman 1
        setCari(inputCari);
    }

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    async function onSubmit(e) {
        e.preventDefault();
        setErrors({});
        setPesan("");
        try {
            const sedangEdit = editId !== null;
            if (sedangEdit) {
                await karyawanApi.update(editId, form);
            } else {
                await karyawanApi.create(form);
            }
            setForm(initialState);
            setEditId(null);
            if (!sedangEdit && halaman !== 1) {
                setHalaman(1);      // data baru ada di halaman 1; perubahan halaman memicu muat ulang
            } else {
                await fetchData();
            }
        } catch (error) {
            if (error.status === 422) {
                setErrors(error.errors);
            } else {
                setPesan(error.message);
            }
        }
    }

    function onEdit(item) {
        setEditId(item.id);
        setForm({
            kode: item.kode,
            nama: item.nama,
            jabatan: item.jabatan,
            divisi_id: item.divisi?.id ?? "",
        });
    }

    async function onDelete(id) {
        if (!window.confirm("Apakah anda yakin?")) return;
        try {
            await karyawanApi.remove(id);
            if (items.length === 1 && halaman > 1) {
                setHalaman(halaman - 1);    // item terakhir di halaman ini terhapus: mundur satu halaman
            } else {
                await fetchData();
            }
        } catch (error) {
            setPesan(error.message);
        }
    }

    return (
        <div style={{ maxWidth: 800, margin: "0 auto", padding: 16 }}>
            <h1>Data Karyawan</h1>
            {pesan && <p style={{ color: "red" }}>{pesan}</p>}

            <form onSubmit={onCari} style={{ marginBottom: 16 }}>
                <input
                    placeholder="Cari nama..."
                    value={inputCari}
                    onChange={(e) => setInputCari(e.target.value)}
                />
                <button type="submit">Cari</button>
            </form>

            <form onSubmit={onSubmit} style={{ marginBottom: 16 }}>
                {["kode", "nama", "jabatan"].map((field) => (
                    <div key={field} style={{ marginBottom: 6 }}>
                        <input
                            name={field}
                            placeholder={field}
                            value={form[field]}
                            onChange={onChange}
                        />
                        {errors[field] && (
                            <small style={{ color: "red" }}> {errors[field][0]}</small>
                        )}
                    </div>
                ))}

                <div style={{ marginBottom: 6 }}>
                    <select name="divisi_id" value={form.divisi_id} onChange={onChange}>
                        <option value="">-- tanpa divisi --</option>
                        {divisi.map((d) => (
                            <option key={d.id} value={d.id}>{d.nama}</option>
                        ))}
                    </select>
                    {errors.divisi_id && (
                        <small style={{ color: "red" }}> {errors.divisi_id[0]}</small>
                    )}
                </div>

                <button type="submit">{editId ? "Simpan Perubahan" : "Tambah"}</button>
                {editId && (
                    <button
                        type="button"
                        onClick={() => {
                            setEditId(null);
                            setForm(initialState);
                            setErrors({});
                        }}
                    >
                        Batal
                    </button>
                )}
            </form>

            <div style={{ marginBottom: 16 }}>
                <button disabled={halaman <= 1} onClick={() => setHalaman(halaman - 1)}>
                    Sebelumnya
                </button>
                <span> Halaman {meta.current_page} dari {meta.last_page} </span>
                <button disabled={halaman >= meta.last_page} onClick={() => setHalaman(halaman + 1)}>
                    Berikutnya
                </button>
            </div>

            {loading ? (
                <p>Memuat...</p>
            ) : (
                <table
                    border="1"
                    cellPadding="8"
                    cellSpacing="0"
                    style={{ width: "100%", borderCollapse: "collapse" }}
                >
                    <thead>
                        <tr>
                            <th>Kode</th>
                            <th>Nama</th>
                            <th>Jabatan</th>
                            <th>Divisi</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item) => (
                            <tr key={item.id}>
                                <td>{item.kode}</td>
                                <td>{item.nama}</td>
                                <td>{item.jabatan}</td>
                                <td>{item.divisi?.nama ?? "-"}</td>
                                <td>
                                    <button onClick={() => onEdit(item)}>Edit</button>
                                    <button onClick={() => onDelete(item.id)}>Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}