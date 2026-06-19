import ItemForm from "../components/ItemForm";

function ReportLost() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <ItemForm
        title="Report Lost Item"
        locationPlaceholder="Where did you lose it?"
        dateLabel="Date Lost"
        submitMessage="Lost item reported successfully!"
      />
    </div>
  );
}

export default ReportLost;