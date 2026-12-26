export default function FloatingLabelInput({ label = '邮箱地址', type = 'email' }:
  { label?: string; type?: string }) {
  return (<>
    <style>{`.fx-field{position:relative}
      .fx-field input{width:100%;box-sizing:border-box;padding:16px 14px;border-radius:12px;border:1px solid #2a3550;background:#121722;color:#e6e9f0;font-size:16px;outline:none;transition:border-color .25s,box-shadow .25s}
      .fx-field input:focus{border-color:#4f7cff;box-shadow:0 0 0 3px rgba(79,124,255,.22)}
      .fx-field label{position:absolute;left:10px;top:50%;transform:translateY(-50%);padding:0 5px;color:#8b96ab;font-size:16px;pointer-events:none;transition:all .22s ease}
      .fx-field input:focus+label,.fx-field input:not(:placeholder-shown)+label{top:0;font-size:12px;color:#7ea2ff;background:#0b0e14}
      @media (prefers-reduced-motion: reduce){.fx-field label{transition:none}}`}</style>
    <div className="fx-field">
      <input id="fx-field-input" type={type} placeholder=" "/>
      <label htmlFor="fx-field-input">{label}</label>
    </div></>);
}
