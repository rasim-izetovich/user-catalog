export const SearchInput = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => (
  <input
    className="search-input"
    type="text"
    placeholder="Search users..."
    value={value}
    onChange={e => onChange(e.target.value)}
  />
);