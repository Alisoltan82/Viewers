-- Called after each DICOM instance is received
function OnStoredInstance(instanceId, tags, metadata)
  local filename = metadata['FilePath']

  if string.match(filename, "%.dicom$") then
    local newPath = string.gsub(filename, "%.dicom$", ".dcm")
    os.rename(filename, newPath)
    PrintRecursive(tags)
    PrintRecursive(metadata)
  end
end
