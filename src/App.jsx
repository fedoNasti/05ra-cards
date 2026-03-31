import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import CardBody from './components/CardBody'
import CardImage from './components/CardImage'

function App() {

  const cardData = {
    image: 'https://yt3.ggpht.com/a/AATXAJzMLdwpwhrJMgnsmv_twkHVgiCFOq6LUPbXSONj2A=s900-c-k-c0xffffffff-no-rj-mo',
    title: 'Card title',
    text: 'Some quick example text to build on the card title and make up the bulk of the card\'s content.'
    
  };

  return (
    <>
      <Card>
        <CardImage image={cardData.image} />
        <CardBody title={cardData.title} text={cardData.text}/>
      </Card>
    </>
  )
}

export default App
