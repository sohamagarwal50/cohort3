const style = {
  width: 320,
  backgroundColor: "white",
  borderRadius: 10,
  borderColor: "white",
  borderWidth: 1,
  borderStyle: "solid", // add if you want visible border
  padding: 20,
  margin: 10,
};

export function PostComponent({ name, subtitle, image, time, description }) {
  return (
    <div style={style}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <img src={image} alt={`${name} avatar`} style={{ width: 40, height: 40, borderRadius: 40 }} />
        <div style={{ fontSize: 14, marginLeft: 5 }}>
          <div style={{ fontWeight: 600 }}>{name}</div>
          <div style={{ fontSize: 12, color: "#666" }}>{subtitle}</div>
        </div>

        {/* push time to the right */}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
          {time ? <div style={{ fontSize: 12, color: "#999" }}>{time}</div> : null}
          <img
            src="https://imgs.search.brave.com/HR4XL7q_XpiQSqNwAl17jYkdNBrGw-fKdXxJlCr-uls/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTM3/MDc3ODM3Ni9waG90/by9jbG9jay02LW9j/bG9jay5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9VTZKUXI5/UFdPYmVuY2lOMHVj/QkgycXJFeWd5WlY4/VUdDem1UQ1pVRnVE/cz0"
            alt="icon"
            style={{ width: 15, height: 15 }}
          />
        </div>
      </div>

      <div style={{ fontSize: 14, marginTop: 12 }}>{description}</div>
    </div>
  );
}