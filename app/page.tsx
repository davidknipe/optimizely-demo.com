import { auth, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();

  return (
    <main
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "2rem",
      }}
    >
      <div
        style={{
          backgroundColor: "#ffffff",
          borderRadius: "8px",
          padding: "3rem",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          textAlign: "center",
          maxWidth: "480px",
          width: "100%",
        }}
      >
        <h1
          style={{
            color: "#0057FF",
            fontSize: "2rem",
            marginTop: 0,
            marginBottom: "1rem",
          }}
        >
          {session?.user?.name
            ? `Hello, ${session.user.name}!`
            : "Hello, World!"}
        </h1>

        {session?.user?.email && (
          <p style={{ color: "#666", marginBottom: "2rem" }}>
            {session.user.email}
          </p>
        )}

        <p style={{ color: "#666", marginBottom: "2rem" }}>
          Optimizely Demo Sites
        </p>

        {session?.user && (
          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button
              type="submit"
              style={{
                backgroundColor: "#0057FF",
                color: "#ffffff",
                border: "none",
                borderRadius: "4px",
                padding: "0.6rem 1.5rem",
                fontSize: "0.9rem",
                cursor: "pointer",
              }}
            >
              Sign out
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
