import ResetPassword from "@/components/reset-password";

type Params = Promise<{ id: string, token: string  }>

export default async function Page(props: {
  params: Params
}){
  const params = await props.params;
  const id = params.id;
  const token = params.token;

  return <ResetPassword id={id} token={token}/>;
}

