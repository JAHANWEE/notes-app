import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  Animated,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Modal,
  useColorScheme,
  useWindowDimensions,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { useState, useMemo, useRef, useEffect } from "react";

import {
  light,
  dark,
  listStyles as ls,
  editorStyles as es,
  modalStyles as ms,
  composedCardPhone,
  composedCardTablet,
  type Theme,
} from "./styles/notes";
import { SearchIcon, PlusIcon, VerticalDotsIcon, NoteIcon, FlowerIcon } from "./components/Icons";

// types

interface Note {
  id: string;
  title: string;
  body: string;
  createdAt: string;
}

// helpers

function formatDate(): string {
  return new Date().toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric",
  });
}

function preview(body: string): string {
  const t = body.trim();
  return t.length > 70 ? t.slice(0, 70) + "..." : t || "no content";
}

// split notes into two columns for masonry feel
function splitColumns(notes: Note[]): [Note[], Note[]] {
  const left: Note[] = [];
  const right: Note[] = [];
  notes.forEach((n, i) => (i % 2 === 0 ? left : right).push(n));
  return [left, right];
}

const HEADER_DARK = require("../../assets/header-bg.jpg");
const HEADER_LIGHT = require("../../assets/header-bg-light.jpg");

// note menu

function NoteMenu({ note, t, onEdit, onDelete, onClose }: {
  note: Note; t: Theme;
  onEdit: () => void; onDelete: () => void; onClose: () => void;
}) {
  return (
    <Modal transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={ms.backdrop} onPress={onClose}>
        <Pressable style={[ms.popup, { backgroundColor: t.surface }]} onPress={() => {}}>
          <Pressable style={({ pressed }) => [ms.button, { opacity: pressed ? 0.5 : 1 }]} onPress={onEdit}>
            <Text style={[ms.editText, { color: t.text }]}>Edit</Text>
          </Pressable>
          <View style={[ms.divider, { backgroundColor: t.border }]} />
          <Pressable style={({ pressed }) => [ms.button, { opacity: pressed ? 0.5 : 1 }]} onPress={onDelete}>
            <Text style={ms.deleteText}>Delete</Text>
          </Pressable>
          <View style={[ms.divider, { backgroundColor: t.border }]} />
          <Pressable style={({ pressed }) => [ms.button, { opacity: pressed ? 0.5 : 1 }]} onPress={onClose}>
            <Text style={[ms.cancelText, { color: t.text }]}>Cancel</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

// single note card

function NoteCard({ note, index, t, onPress, onMenu }: {
  note: Note; index: number; t: Theme;
  onPress: () => void; onMenu: () => void;
}) {
  const bg = t.cards[index % t.cards.length];
  return (
    <Pressable
      style={({ pressed }) => [
        composedCardPhone,
        { backgroundColor: bg, opacity: pressed ? 0.88 : 1 },
      ]}
      onPress={onPress}
    >
      <View style={ls.cardFooter}>
        <Text style={[ls.cardTag, { color: t.cardText }]}>note</Text>
        <Pressable onPress={onMenu} hitSlop={8} style={ls.cardMenu}>
          <VerticalDotsIcon color={t.cardText} size={14} />
        </Pressable>
      </View>
      <Text style={[ls.cardTitle, { color: t.cardText }]} numberOfLines={2}>
        {note.title}
      </Text>
      <Text style={[ls.cardPreview, { color: t.cardText }]} numberOfLines={3}>
        {preview(note.body)}
      </Text>
      <Text style={[ls.cardDate, { color: t.cardText }]}>{note.createdAt}</Text>
    </Pressable>
  );
}

// main

export default function NotesScreen() {
  const systemScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemScheme === "dark");
  const t: Theme = isDark ? dark : light;

  const toggleAnim = useRef(new Animated.Value(isDark ? 1 : 0)).current;
  useEffect(() => {
    Animated.timing(toggleAnim, { toValue: isDark ? 1 : 0, duration: 200, useNativeDriver: true }).start();
  }, [isDark]);

  const { width } = useWindowDimensions();
  const isTablet = width >= 600;

  const [view, setView] = useState<"list" | "editor">("list");
  const [notes, setNotes] = useState<Note[]>([]);
  const [query, setQuery] = useState("");
  const [menuNote, setMenuNote] = useState<Note | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editDate, setEditDate] = useState("");

  const insets = useSafeAreaInsets();

  const filtered = useMemo(() => {
    if (!query.trim()) return notes;
    const q = query.toLowerCase();
    return notes.filter((n) => n.title.toLowerCase().includes(q) || n.body.toLowerCase().includes(q));
  }, [query, notes]);

  const openNew = () => {
    setEditingId(null); setEditTitle(""); setEditBody(""); setEditDate(formatDate()); setView("editor");
  };

  const openEdit = (note: Note) => {
    setEditingId(note.id); setEditTitle(note.title); setEditBody(note.body); setEditDate(note.createdAt); setView("editor");
  };

  const saveNote = () => {
    if (!editTitle.trim()) return;
    if (editingId) {
      setNotes(notes.map((n) => n.id === editingId ? { ...n, title: editTitle.trim(), body: editBody } : n));
    } else {
      setNotes([{ id: Date.now().toString(), title: editTitle.trim(), body: editBody, createdAt: editDate }, ...notes]);
    }
    setView("list");
  };

  const confirmDelete = () => {
    if (!menuNote) return;
    setNotes(notes.filter((n) => n.id !== menuNote.id));
    setMenuNote(null);
  };

  const flatTitleStyle = StyleSheet.flatten(es.titleInput);
  const titleMultiplierCap = 1.3;

  // list view

  if (view === "list") {
    const [leftCol, rightCol] = splitColumns(filtered);

    return (
      <>
        <StatusBar style={isDark ? "light" : "dark"} />
        <SafeAreaView style={[ls.container, { backgroundColor: t.bg }]} edges={["top"]}>

          {/* header */}
          <View style={ls.header}>
            <View style={ls.headerLeft}>
              <Text style={[ls.greeting, { color: t.textTertiary }]}>
                {new Date().toLocaleDateString("en-US", { weekday: "long" }).toLowerCase()}
              </Text>
              <Text style={[ls.title, { color: t.text }]}>my little diary ♡</Text>
              {notes.length > 0 && (
                <Text style={[ls.noteCount, { color: t.textTertiary }]}>
                  {notes.length} {notes.length === 1 ? "note" : "notes"}
                </Text>
              )}
            </View>
            <View style={ls.headerRight}>
              <View style={ls.themeRow}>
                <Pressable
                  onPress={() => setIsDark(v => !v)}
                  style={[ls.toggle, { backgroundColor: isDark ? "#3D3A52" : "#ECDFED" }]}
                  android_ripple={null}
                >
                  <Animated.View style={[
                    ls.toggleThumb,
                    {
                      backgroundColor: "#f7b0ff",
                      transform: [{ translateX: toggleAnim.interpolate({ inputRange: [0, 1], outputRange: [2, 18] }) }],
                    },
                  ]} />
                </Pressable>
              </View>
            </View>
          </View>

          {/* search */}
          <View style={[ls.searchContainer, { backgroundColor: t.surface }]}>
            <SearchIcon color={t.textTertiary} size={15} />
            <TextInput
              style={[ls.searchInput, { color: t.text }]}
              value={query}
              onChangeText={setQuery}
              placeholder="search notes..."
              placeholderTextColor={t.placeholder}
              autoCapitalize="none"
              autoCorrect={false}
              clearButtonMode="while-editing"
              returnKeyType="search"
            />
          </View>

          {/* masonry grid */}
          <ScrollView
            contentContainerStyle={[
              ls.grid,
              { paddingBottom: insets.bottom + 110 },
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {filtered.length === 0 ? (
              <View style={ls.emptyContainer}>
                <FlowerIcon size={64} color={isDark ? "#4D3A5A" : "#D8C8E0"} />
                <Text style={[ls.emptyTitle, { color: t.textTertiary }]}>no notes yet</Text>
                <Text style={[ls.emptySubtitle, { color: t.textTertiary }]}>
                  tap the button below to start writing
                </Text>
              </View>
            ) : (
              <View style={{ flexDirection: "row" }}>
                {/* left column */}
                <View style={[ls.column, { marginRight: 2 }]}>
                  {leftCol.map((note, i) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      index={i * 2}
                      t={t}
                      onPress={() => openEdit(note)}
                      onMenu={() => setMenuNote(note)}
                    />
                  ))}
                </View>
                {/* right column .. offset for masonry feel */}
                <View style={[ls.column, { marginLeft: 2, marginTop: 28 }]}>
                  {rightCol.map((note, i) => (
                    <NoteCard
                      key={note.id}
                      note={note}
                      index={i * 2 + 1}
                      t={t}
                      onPress={() => openEdit(note)}
                      onMenu={() => setMenuNote(note)}
                    />
                  ))}
                </View>
              </View>
            )}
          </ScrollView>

          {/* FAB */}
          <Pressable
            style={({ pressed }) => [
              ls.fab,
              {
                backgroundColor: t.accent,
                bottom: insets.bottom + 20,
                shadowColor: t.shadow,
                opacity: pressed ? 0.85 : 1,
              },
            ]}
            onPress={openNew}
            hitSlop={8}
          >
            <Text style={{ color: "#fff", fontSize: 14, fontWeight: "700" }}>New Note</Text>
            <PlusIcon color="#fff" size={16} />
          </Pressable>

          {menuNote && (
            <NoteMenu
              note={menuNote} t={t}
              onEdit={() => { openEdit(menuNote); setMenuNote(null); }}
              onDelete={confirmDelete}
              onClose={() => setMenuNote(null)}
            />
          )}

        </SafeAreaView>
      </>
    );
  }

  // editor view

  const overlayColor = isDark ? "rgba(28,26,46,0.52)" : "rgba(100,40,160,0.28)";

  return (
    <>
      <StatusBar style="light" />
      <View style={[es.container, { backgroundColor: t.bg }]}>

        {/* colorful image header */}
        <ImageBackground
          source={isDark ? HEADER_DARK : HEADER_LIGHT}
          style={[es.headerImage, { paddingTop: insets.top }]}
          resizeMode="cover"
        >
          <View style={[es.headerOverlay, { backgroundColor: overlayColor }]}>
            <View style={es.headerTopRow}>
              <Pressable
                style={({ pressed }) => [es.backButton, { opacity: pressed ? 0.6 : 1 }]}
                onPress={() => setView("list")}
                hitSlop={12}
              >
                <Text style={es.backLabel}>←</Text>
              </Pressable>
            </View>
            <Text style={es.headerDate}>{editDate}</Text>
          </View>
        </ImageBackground>

        {/* floating paper card overlapping header */}
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <View style={[es.paperCard, { flex: 1, marginBottom: 0, backgroundColor: t.surface, shadowColor: t.shadow }]}>
            <TextInput
              style={[es.titleInput, { color: t.text }]}
              value={editTitle}
              onChangeText={setEditTitle}
              placeholder="note title..."
              placeholderTextColor={t.placeholder}
              autoFocus={!editingId}
              returnKeyType="next"
              maxFontSizeMultiplier={titleMultiplierCap}
            />
            <View style={[es.divider, { backgroundColor: t.accent }]} />
            <ScrollView
              style={{ flex: 1 }}
              keyboardShouldPersistTaps="handled"
              showsVerticalScrollIndicator={false}
            >
              <TextInput
                style={[es.bodyInput, { color: t.text }]}
                value={editBody}
                onChangeText={setEditBody}
                placeholder="start writing..."
                placeholderTextColor={t.placeholder}
                multiline
                autoCorrect
                autoCapitalize="sentences"
              />
            </ScrollView>
          </View>

          {/* save button at bottom */}
          <View style={[es.saveBar, { paddingBottom: insets.bottom + 8, backgroundColor: t.bg }]}>
            <Pressable
              style={({ pressed }) => [
                es.saveButton,
                { backgroundColor: t.accent, shadowColor: t.accent, opacity: pressed ? 0.85 : 1 },
                !editTitle.trim() && es.saveButtonDisabled,
              ]}
              onPress={saveNote}
              disabled={!editTitle.trim()}
            >
              <Text style={[es.saveLabel, { color: t.accentText }]}>
                {editingId ? "update note" : "save note"}
              </Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>

      </View>
    </>
  );
}
