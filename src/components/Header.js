import { useDispatch } from "react-redux";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
const Header = () => {
  const navigate = useNavigate();
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {
        navigate("/");
      })
      .catch((error) => {
        // An error happened.
      });
  };
  return (
    <div className="absolute px-8 py-2 bg-gradient-to-b from-black w-full flex justify-between">
      <img
        className="w-44"
        src="https://occ.a.nflxso.net/dnmt/api/v6/iL4oJVDYZ8KLSrJ6eG2OwtghbfQ/AAAAAS6l27Vlg_wxQ-yA9fRU5ACyEbvDusVWAvGSsm1FIsZ-I7pe9LWOTyLiZsiZnErgGXdsu47uK6pD6hEUP-KSSnGkP3XCE3mwQ21wKhpQXOyTYkX44jQUUpRDmdM8GLl8KfffPfJUTXk.svg"
        alt="logo"
      ></img>
      <div className="flex text-white">
        <button onClick={handleSignOut}>Sing out</button>
      </div>
    </div>
  );
};

export default Header;
