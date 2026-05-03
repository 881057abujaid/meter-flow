import { Toaster } from "react-hot-toast";

const CustomToaster = () => {
  return (
    <Toaster
      position="top-right"
      reverseOrder={false}
      gutter={12}
      containerStyle={{
        top: 40,
        right: 40,
      }}
      toastOptions={{
        duration: 4000,
        style: {
          background: 'rgba(10, 15, 25, 0.7)',
          backdropFilter: 'blur(16px) saturate(180%)',
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: '20px',
          color: '#F8FAFC',
          padding: '16px 24px',
          fontSize: '14px',
          fontWeight: '600',
          boxShadow: '0 10px 40px -10px rgba(0, 0, 0, 0.5)',
          maxWidth: '400px',
        },
        success: {
          iconTheme: {
            primary: '#00F2FE', // Brand Cyan
            secondary: 'rgba(0, 0, 0, 0)',
          },
          style: {
            border: '1px solid rgba(0, 242, 254, 0.2)',
            boxShadow: '0 0 20px rgba(0, 242, 254, 0.1)',
          },
        },
        error: {
          iconTheme: {
            primary: '#FB7185', // Rose 400
            secondary: 'rgba(0, 0, 0, 0)',
          },
          style: {
            border: '1px solid rgba(251, 113, 133, 0.2)',
            boxShadow: '0 0 20px rgba(251, 113, 133, 0.1)',
          },
        },
      }}
    />
  );
};

export default CustomToaster;
