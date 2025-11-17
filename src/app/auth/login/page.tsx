
import {Container, Card, Heading,Text, Flex, Link} from '@radix-ui/themes'
import NavLink from 'next/link';
import SigninForm from '@/src/components/auth/SigninForm'

function LoginPage() {
  return (
    <>
    <Container size="1" height="100%" className='p-3 md:p-0 '>
      <Flex className='h-screen w-full items-center'>
        <Card className='w-full p-7'>
          <Heading >Sign In

          </Heading>
          <SigninForm/>
          <Flex justify="between" my="4">
            <Text>
             Don´t Have Account?
            </Text>
            <Link asChild>
            <NavLink href="/auth/register" passHref>
       SingUp
            </NavLink>
     
            </Link>
          </Flex>
        </Card>

      </Flex>

    </Container>
    </>
  )
}

export default LoginPage;