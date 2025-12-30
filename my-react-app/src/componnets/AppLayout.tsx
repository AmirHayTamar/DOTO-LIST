import { Outlet, NavLink } from "react-router-dom";
import "../css/AppLayout.css";

const AppLayout = () => (
  <>
    <nav className="navbar" dir="rtl">
      <h2>TODO LIST</h2>
      <div>
        <NavLink to="/">דף הבית</NavLink>
        <NavLink to="/addTodo">הוספת משימה חדשה</NavLink>
        <NavLink to="/history">היסטוריית משימות</NavLink>
      </div>
    </nav>
    <Outlet />
  </>
);

export default AppLayout;
