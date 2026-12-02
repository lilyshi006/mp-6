import { UserProps } from "@/types";
import Image from "next/image";
import styled from "styled-components";

const Container = styled.main`
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #FFDCDC;
    padding: 30px;
`;

const Card = styled.div`
    background-color: #FFF9D6;
    padding: 40px;
    width: 100%;
    max-width: 650px;
`;

const Heading = styled.h1`
    color: #8EA66B;
    text-align: center;
    font-size: 32px;
`;

const Profile = styled.div`
    display: flex;
    align-items: center;
    gap: 30px;
    margin-top: 30px;
`;

const Information = styled.div`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

const Label = styled.p`
    color: #8EA66B;
    font-weight: bold;
`;

const Value = styled.p`
    color: #6D695C;
`;

export default function ProfileDisplay({ user }: { user: UserProps }) {
    return (
        <Container>
            <Card>
                <Heading>Welcome!</Heading>
                <Profile>
                    <Image
                        src={user.picture}
                        alt="Profile picture"
                        width={150}
                        height={150}
                    />
                    <Information>
                        <div>
                            <Label>Name</Label>
                            <Value>{user.name}</Value>
                        </div>
                        <div>
                            <Label>Username</Label>
                            <Value>{user.username}</Value>
                        </div>
                        <div>
                            <Label>Email</Label>
                            <Value>{user.email}</Value>
                        </div>
                        <div>
                            <Label>Signed in with</Label>
                            <Value>{user.provider}</Value>
                        </div>
                    </Information>
                </Profile>
            </Card>
        </Container>
    );
}