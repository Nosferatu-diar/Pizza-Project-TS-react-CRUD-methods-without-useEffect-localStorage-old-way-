import type { FC } from 'react'
import type { Pizza } from '../models/pizza'
import SinglePizza from './SinglePizza'

interface DisplayPizzasProps {
	pizzaList: Pizza[]
	updatePizza: (newPizza: Pizza) => void
	deletePizza: (id: number) => void
}

const DisplayPizzas: FC<DisplayPizzasProps> = ({
	pizzaList,
	updatePizza,
	deletePizza,
}) => {
	return (
		<div className='container'>
			{pizzaList.map(pizza => {
				return (
					<SinglePizza
						key={pizza.id}
						updatePizza={updatePizza}
						pizza={pizza}
						deletePizza={deletePizza}
					/>
				)
			})}
		</div>
	)
}

export default DisplayPizzas
