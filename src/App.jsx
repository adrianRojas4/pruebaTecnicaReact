import {ContextProvider} from './contexto/Context'
import { List } from './components/List';
import { Option } from './components/Option';
import { Content } from './components/Content';
import './App.css';

const MainContent = () => {
  return (
      <div>
        <h1>Prueba Técnica</h1>          
          <List>
          <Option value="home">Home</Option>
          <Option value="settings">Settings</Option>
          <Option value="profile">Profile</Option>
        </List>

        <Content value="home">contenido a</Content>
        <Content value="settings">contenido b</Content>
        <Content value="profile">contenido c</Content>
      </div>
    );
}

function App() {
  //se manda el valor inicial de home al contexto
  return (
    <ContextProvider initialValue="home">
      <MainContent />
    </ContextProvider>
  );
}

export default App;
