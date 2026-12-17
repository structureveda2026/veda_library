import React from "react";
import { useParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import SubjectDetailPage from "./SubjectDetailPage.jsx";
import VedaSubjectView, { CORE_VEDA_SLUGS } from "../components/library/VedaSubjectView.jsx";
import UpanishadSubjectView from "../components/library/UpanishadSubjectView.jsx";

/**
 * Route wrapper: the four core Vedas and Upanishads get the redesigned, home-themed
 * detail views. Everything else keeps the existing SubjectDetailPage unchanged.
 */
export default function VedaUpanishadSubjectRoute({ kind, onOpenSearch }) {
  const { subject = "" } = useParams();
  const { isHindi } = useLanguage();
  const slug = String(subject).toLowerCase();

  if (kind === "veda" && CORE_VEDA_SLUGS.includes(slug)) {
    return <VedaSubjectView key={slug} subject={slug} isHindi={isHindi} />;
  }
  if (kind === "upanishad") {
    return <UpanishadSubjectView key={slug} subject={slug} isHindi={isHindi} />;
  }
  return <SubjectDetailPage onOpenSearch={onOpenSearch} />;
}
