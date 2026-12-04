import Button from "@/components/shared/Button/Button";
import Divider from "@/components/shared/Divider/Divider";
import appRoutes from "@/routes/appRoutes";
import externalRoutes from "@/routes/externalRoutes";

import Head from "next/head";
import Image from "next/image";

const techItems = [
  {
    title: "Nextjs",
    url: "https://nextjs.org/docs/getting-started"
  },
  {
    title: "Redux Toolkit",
    url: "https://redux-toolkit.js.org/introduction/getting-started"
  },
  {
    title: "Redux Toolkit Query",
    url: "https://redux-toolkit.js.org/rtk-query/overview"
  },
  { title: "Tailwind CSS", url: "https://tailwindcss.com/" }
];

export default function Home(): JSX.Element {
  return (
    <>
      <Head>
        <title>Dualboot React Seed</title>
        <link rel="icon" href="/assets/images/favicon.png" />
      </Head>

      <div className="m-auto flex w-full flex-col p-5">
        <article className="mb-5 grid gap-2">
          <h1 className="text-2xl font-semibold tracking-tight">
            Welcome to the Dualboot React Seed project
          </h1>

          <h2 className="text-xl font-medium tracking-tight">
            This is generated from the&nbsp;
            <pre className="relative mt-[1px] inline-block rounded-md bg-error-100 px-2 py-1 text-sm text-white">
              pages
            </pre>
            &nbsp;folder
          </h2>

          <p className="mt-5">
            Feel free to remove all the content in this page <b>(index.tsx)</b>{" "}
            to start working on your app.
          </p>
        </article>

        <article className="mb-4 grid grid-cols-1">
          <Button
            href={externalRoutes.seedGithubRepository()}
            target="_blank"
            variant="success"
            label="Check the repository for this project"
          />

          <Button
            href={externalRoutes.cliGithubRepository()}
            target="_blank"
            variant="success"
            label="Check the dualboot react cli"
          />
        </article>

        <Divider />

        <h3 className="mb-5 text-xl font-bold text-neutral-600 dark:text-neutral-400">
          Technologies used
        </h3>

        <ul className="list-none p-0">
          {techItems.map((item) => (
            <li key={item.title} className="list-item">
              <p className="grid max-w-[2/3] grid-flow-col grid-cols-2 gap-5 text-left">
                <span className="font-bold">{item.title}</span>
                <Button
                  label="read docs"
                  variant="link"
                  href={item.url}
                  target="_blank"
                  className="relative text-primary-100 hover:text-primary-200"
                >
                  <svg
                    aria-hidden="true"
                    className="absolute -right-3 bottom-[12px] inline w-2 select-none opacity-90"
                    height="7"
                    viewBox="0 0 6 6"
                    width="7"
                  >
                    <path
                      d="M1.25215 5.54731L0.622742 4.9179L3.78169 1.75597H1.3834L1.38936 0.890915H5.27615V4.78069H4.40513L4.41109 2.38538L1.25215 5.54731Z"
                      fill="silver"
                    ></path>
                  </svg>
                </Button>
              </p>
            </li>
          ))}
        </ul>

        <br />

        <Divider />

        <h4 className="mb-5 text-xl font-bold text-neutral-600 dark:text-neutral-400">
          Example Pages
        </h4>

        <Button
          href={appRoutes.todosPath()}
          label="Todos Page"
          variant="primary"
        />

        <Button
          href={appRoutes.exampleRouteWithAppRouter()}
          label="Example page using app directory"
          variant="destructive"
        />

        <div className="mx-auto my-10 w-full text-center">
          <Image
            src="/assets/images/logo.png"
            alt="Dualboot Partners Logo"
            width={197}
            height={56}
          />
        </div>
      </div>
    </>
  );
}
