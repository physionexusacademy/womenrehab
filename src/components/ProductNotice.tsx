/** A plain notice shown at the top of every page until the product's own clinician reviewer has signed the content off. */
export function ProductNotice() {
  return (
    <div role="note" style={{ background: "#f7efe9", color: "#6a5a4d", padding: "8px 16px", fontSize: 13, textAlign: "center", borderBottom: "1px solid #ecdcd0" }}>
      Women&apos;s health content here has not yet been reviewed by a clinician. It is exercise support, not a diagnosis or treatment. Your physiotherapist decides your programme.
    </div>
  );
}
