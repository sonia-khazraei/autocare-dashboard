import { MantineProvider } from '@mantine/core'
import './App.css'
import '@mantine/core/styles.css';
import Layout from './components/Layout/Layout';

function App() {

  return (
    <MantineProvider >
      <Layout>
        <h1>My AutoCare Application</h1>
      </Layout>
    </MantineProvider>


  )
}

export default App
