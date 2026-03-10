import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import "./App.css";

function App() {
  return (
    <div>
      <Header />

      <div className="card-container">
        <Card image="https://picsum.photos/200/300" caption="Beautiful random image" />
        <Card image="https://picsum.photos/200/301" caption="Another random image" />
        <Card image="https://picsum.photos/200/302" caption="One more image example" />
        <Card image="https://picsum.photos/200/303" caption="Fourth image example" />
      </div>

      <Footer />
    </div>
  );
}

export default App;