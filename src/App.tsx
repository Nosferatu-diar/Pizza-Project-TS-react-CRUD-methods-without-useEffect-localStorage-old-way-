import { useState, type FC } from 'react'
import './App.css'
import AddPizzaForm from './components/AddPizzaForm'
import DisplayPizzas from './components/DisplayPizzas'
import type { Pizza } from './models/pizza'

const App: FC = () => {
	const [pizzaList, setPizzaList] = useState<Pizza[]>(() => {
		const saved = localStorage.getItem('pizzas')
		return saved ? JSON.parse(saved) : []
	})

	const addPizza = (newPizza: Pizza) => {
		const updated = [...pizzaList, newPizza]
		setPizzaList(updated)
		localStorage.setItem('pizzas', JSON.stringify(updated))
	}
	const updatePizza = (newPizza: Pizza) => {
		const newUpdatePizza = pizzaList.map(pizza =>
			pizza.id === newPizza.id ? newPizza : pizza
		)
		setPizzaList(newUpdatePizza)
		localStorage.setItem('pizzas', JSON.stringify(newUpdatePizza))
	}

	const deletePizza = (id: number) => {
		const newPizzaList = pizzaList.filter(pizza => pizza.id !== id)
		setPizzaList(newPizzaList)
		localStorage.setItem('pizzas', JSON.stringify(newPizzaList))
	}
	return (
		<div className='App'>
			<div className='wrap'>
				<span className='heading'>Наша пиццерия</span>
				<AddPizzaForm addPizza={addPizza} />

				<DisplayPizzas
					pizzaList={pizzaList}
					updatePizza={updatePizza}
					deletePizza={deletePizza}
				/>
			</div>
		</div>
	)
}

export default App
