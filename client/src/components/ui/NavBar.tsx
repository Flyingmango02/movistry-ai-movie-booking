function NavBar() {
    return (
        <div className="nav-bar">
            <div className="logo-container">Movistry</div>
            <div className="side-container">
                <input type="text" placeholder="search..." />
                <button>Search</button>
            </div>
        </div>
    );
}

export default NavBar