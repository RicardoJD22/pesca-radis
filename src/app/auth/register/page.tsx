
import {Container, Card, Heading,Text, Flex, Link} from '@radix-ui/themes'
import NavLink from 'next/link';
import SignupForm from '@/src/components/auth/SignupForm'
import SignUpForm from '@/src/components/auth/SignupForm';

function RegisterPage() {
  return (
    <>
    <Container size="1" height="100%" className='p-3 md:p-0 '>
      <Flex className='h-screen w-full items-center'>
        <Card className='w-full p-7'>
          <Heading >Sign In

          </Heading>
         <SignUpForm/>
          <Flex justify="between" my="4">
            <Text>
             Already have an Account?
            </Text>
            <Link asChild>
            <NavLink href="/auth/login" passHref>
       SingIn
            </NavLink>
     
            </Link>
          </Flex>
        </Card>

      </Flex>

    </Container>
    </>
  )
}

export default RegisterPage;