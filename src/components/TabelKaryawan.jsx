export default function TabelKaryawan({ items, onEdit, onDelete }) {
    if (items.length === 0) return <p>Tidak ada data.</p>;
    return (
        <table border="1" cellPadding="6" style={{ width: "100%" }}>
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
                {items.map((k) => (
                    <tr key={k.id}>
                        <td>{k.kode}</td>
                        <td>{k.nama}</td>
                        <td>{k.jabatan}</td>
                        <td>{k.divisi?.nama ?? "-"}</td>
                        <td>
                            <button onClick={() => onEdit(k)}>Edit</button>
                            <button onClick={() => onDelete(k.id)}>Hapus</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
     );
}