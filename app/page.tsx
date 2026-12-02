import Link from "next/link";
import styled from "styled-components";

const Container = styled.main`
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background-color: #FFDCDC;
`;

const Card = styled.div`
  width: 100%;
  max-width: 420px;
  padding: 60px 45px;
  background-color: #FFF9D6;
  text-align: center;

`;

const Heading = styled.h1`
  font-size: 36px;
  font-weight: 600;
  color: #8EA66B;
  margin-bottom: 15px;
`;

const Description = styled.p`
  color: #6D695C;
  font-size: 15px;
  margin-bottom: 40px;
`;

const GoogleButton = styled(Link)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  width: 100%;
  padding: 16px;
  background-color: #D8A2A2;
  color: white;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  border: 2px solid #D8A2A2;


  &:hover {
    background-color: #8EA66B;
    border-color: #8EA66B;
  }
`;

const GoogleLogo = styled.span`
  font-size: 20px;
  font-weight: bold;
  color: white;
`;


export default function SignInPage() {
  return (
      <Container>
        <Card>
          <Heading>Welcome!</Heading>

          <Description>
            Sign in to continue to your account.
          </Description>

          <GoogleButton href="/signin/google">
            <GoogleLogo>G</GoogleLogo>
            Sign in with Google
          </GoogleButton>

        </Card>
      </Container>
  );
}
