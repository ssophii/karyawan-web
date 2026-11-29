export default function Paginasi({ halaman, lastPage, onGanti }) {
    return (
        <div style={{ marginTop: 12 }}>
            <button disabled={halaman <= 1} onClick={() => onGanti(halaman - 1)}>Sebelumnya</button>
            <span> Halaman {halaman} dari {lastPage} </span>
            <button disabled={halaman >= lastPage}
                onClick={() => onGanti(halaman + 1)}>Berikutnya</button>
        </div>
    );
}