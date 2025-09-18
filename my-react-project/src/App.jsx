import ProfileCard from "./ProfileCard";

// IMPORT IMAGES (fixed relative paths)
import Img1 from "./assets/Image_A.jpg";
import Img2 from "./assets/Image_B.jpg";
import Img3 from "./assets/Image_C.png";

export default function App() {
  return (
    <div style={{ padding: "80px" }}>
      <h1 style={{textAlign: "center"}}>My Friends 👥</h1>

{/* CONTAINER FOR CARDS */}
<div
style={{
  display: "flex",
  gap: "20px",         // space between cards
flexWrap: "wrap",      // allow wrapping on smaller screens
justifyContent: "center", }}>


      <ProfileCard
        name="Henry"
        age={21}
        bio="I love coding React and exploring Next.js 🚀"
        image={Img1}
      />

      <ProfileCard
        name="Ada"
        age={19}
        bio="I enjoy reading books and learning web design 📚"
        image={Img2}
      />

      <ProfileCard
        name="Chinedu"
        age={23}
        bio="I’m into photography and playing football ⚽"
        image={Img3}
      />
    </div>
    </div>
  );
}
