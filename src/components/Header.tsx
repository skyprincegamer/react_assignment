export function Header() {
    const ulStyle = {
        listStyleType: 'none',
        display: 'flex',
        justifyContent: 'space-around',
    }
    const navStyle = {
        backgroundColor: 'orange',
        padding: '10px',
        width: '90vw'
    }
    const liStyle = {
        padding: '10px',
        color: 'white',
        fontSize: '24px',
        fontWeight: 'bold',
    }
    return (
        <nav style={navStyle}>
            <div className="links">
                <ul style={ulStyle}>
                    {["About" , "Contact" , "Pricing"].map((item) => (
                        <li key={item} style={liStyle}>
                            {item}
                        </li>))}
                </ul>
            </div>
        </nav>
    )
}