import { useNavigate, useLocation, Link } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const theme = params.get("mode") || "light";

  const pageStyle = {
    backgroundColor: theme === "dark" ? "#000" : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    minHeight: "100vh",
    padding: "20px",
  };

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";

    navigate({
      pathname: location.pathname,
      search: `?mode=${newTheme}`,
    });
  };

  const product = {
    name: "Mobile Phone",
    price: 15000,
  };

  return (
    <div style={pageStyle}>
        
      <button onClick={toggleTheme}>
        Toggle Theme
      </button>

      <br /><br />

      <button onClick={() => navigate("/product", { state: product })}>
        Go to Product Page
      </button>

      <br /><br />

      <Link to="/profile?name=Manikumar&age=22">
        Go to Profile Page
      </Link>

      <button onClick={() => navigate("/order")}>
         Go to Order Page
        </button>
    </div>
  );
};

export default Home;
