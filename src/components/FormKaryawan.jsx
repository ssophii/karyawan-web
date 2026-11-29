export default function FormKaryawan({
    form, errors, divisi, editId, onChange, onSubmit, onBatal,
    }) {
        return (
            <form onSubmit={onSubmit} style={{ marginBottom: 16 }}>
                {["kode", "nama", "jabatan"].map((k) => (
                    <div key={k} style={{ marginBottom: 6 }}>
                        <input name={k} placeholder={k} value={form[k]} onChange={onChange} />
                        {errors[k] && <small style={{ color: "red" }}> {errors[k][0]}</small>}
                    </div>
                ))}
                <div style={{ marginBottom: 6 }}>
                    <select name="divisi_id" value={form.divisi_id} onChange={onChange}>
                        <option value="">-- tanpa divisi --</option>
                            {divisi.map((d) => <option key={d.id} value={d.id}>{d.nama}</option>)}
                    </select>
                    {errors.divisi_id && <small style={{ color: "red" }}> {errors.divisi_id[0]}</small>}
                </div>
                <button type="submit">{editId ? "Simpan Perubahan" : "Tambah"}</button>
                    {editId && <button type="button" onClick={onBatal}>Batal</button>}
            </form>
        );
}
