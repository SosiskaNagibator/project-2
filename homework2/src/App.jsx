import FeatureCard from "./components/FeatureCard"
import './App.css'

function App() {
    const features = [
        {
            id: "f1",
            title: "Крутость",
            description: "Наше приложение работает круто"
        },

        {
            id: "f2",
            title: "Скорость",
            description: "Наше приложение работает молниеносно"
        },

        {
            id: "f3",
            title: "Красиво",
            description: "Наше приложение красиво"
        },

        {
            id: "f4",
            title: "Оптимизация",
            description: "Оптимизация на высшем уровне"
        }
    ];

    return (
        <div className="app">
            <div className="features-grid">
                {features.map((feature) => (
                    <FeatureCard
                    key={feature.id}
                    title={feature.title}
                    description={feature.description}
                    />
                ))}
            </div>
        </div>
    )
}

export default App
