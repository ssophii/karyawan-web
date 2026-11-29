import { useEffect, useState } from "react";
import { karyawanApi, divisiApi } from "./api";
import FormKaryawan from "./components/FormKaryawan";
import TabelKaryawan from "./components/TabelKaryawan";
import Paginasi from "./components/Paginasi";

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
    const [halaman, setHalaman] = useState(1);
    const [meta, setMeta] = useState({ current_page: 1, last_page: 1 });
    const [inputCari, setInputCari] = useState("");
    const [cari, setCari] = useState("");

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

    useEffect(() => {
        divisiApi.list()
            .then((body) => setDivisi(body.data))
            .catch((error) => setPesan(error.message));
    }, []);

    useEffect(() => {
        fetchData();
    }, [halaman, cari]);

    function onCari(e) {
        e.preventDefault();
        setHalaman(1);
        setCari(inputCari);
    }

    const onChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    function onBatal() {
        setEditId(null);
        setForm(initialState);
        setErrors({});
    }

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
                setHalaman(1);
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
                setHalaman(halaman - 1);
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

            <FormKaryawan
                form={form}
                errors={errors}
                divisi={divisi}
                editId={editId}
                onChange={onChange}
                onSubmit={onSubmit}
                onBatal={onBatal}
            />

            <form onSubmit={onCari} style={{ marginBottom: 16 }}>
                <input
                    placeholder="Cari nama..."
                    value={inputCari}
                    onChange={(e) => setInputCari(e.target.value)}
                />
                <button type="submit">Cari</button>
            </form>

            <Paginasi
                halaman={halaman}
                lastPage={meta.last_page}
                onGanti={setHalaman}
            />

            {loading ? (
                <p>Memuat...</p>
            ) : (
                <TabelKaryawan items={items} onEdit={onEdit} onDelete={onDelete} />
            )}
        </div>
    );
}