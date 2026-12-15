import { Box, Divider, FormGroup, FormLabel, Link, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import baner from "../../../assets/baner.webp";
import { Inventory2Rounded } from "@mui/icons-material";
import { systemInfo } from "../../../utils";

export default function AboutTab() {
  const [storageUsage, setStorageUsage] = useState<number | undefined>(undefined);

  useEffect(() => {
    const getStorageUsage = async () => {
      const storageUsage = await navigator.storage.estimate();
      setStorageUsage(storageUsage.usage);
    };
    getStorageUsage();
  }, []);

  return (
    <>
      <Typography variant="body1" sx={{ mb: 2 }}>
        📝 A modern Todo Check List app built with React, TypeScript, and MUI featuring quick-add
        DOM controls, keyboard &amp; click listeners, localStorage persistence, task completion
        checkboxes, and offline PWA support.
      </Typography>
      <img src={baner} style={{ width: "100%", height: "auto" }} alt="Todo Check List Screenshot" />
      <Typography variant="caption" sx={{ display: "block", mt: 2 }}>
        Created by{" "}
        <Link href="https://github.com/Mohan4548" target="_blank" rel="noopener noreferrer">
          Mohan4548
        </Link>{" "}
        <br />
        Explore the project on GitHub:{" "}
        <Link
          href="https://github.com/Mohan4548/Todo_check_list"
          target="_blank"
          rel="noopener noreferrer"
        >
          Todo Check List Repository
        </Link>
      </Typography>
      {storageUsage !== undefined && storageUsage !== 0 && (
        <>
          <Divider sx={{ my: 1 }} />
          <FormGroup>
            <FormLabel sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <Inventory2Rounded sx={{ fontSize: "18px" }} />
              Storage Usage
            </FormLabel>
            <Box sx={{ mt: "2px" }}>
              {storageUsage ? `${(storageUsage / 1024 / 1024).toFixed(2)} MB` : "0 MB"}
              {systemInfo.os === "iOS" && " / 50 MB"}
            </Box>
          </FormGroup>
        </>
      )}
    </>
  );
}
