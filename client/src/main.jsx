import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import CustomToaster from './components/ui/CustomToaster';

ReactDOM.createRoot(document.getElementById('root')).render(
    <>
        <App />
        <CustomToaster />
    </>
);