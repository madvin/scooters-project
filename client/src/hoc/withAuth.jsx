import useAuth from '../hooks/useAuth';

export default function withAuth(WrappedComponent) {
  const WrapperComponent = (props) => {
    const authContext = useAuth();
    void WrappedComponent;

    return <WrappedComponent {...props} auth={authContext} />;
  };

  return WrapperComponent;
}
