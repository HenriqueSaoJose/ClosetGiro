import React, { useEffect, useState } from "react";
import {
	Alert,
	ActivityIndicator,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	Text,
	TextInput,
	TouchableOpacity,
	useWindowDimensions,
	View,
} from "react-native";
import { NavigationProp, useNavigation } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { Label } from "../../components/Label";
import { Themes } from "../../global/themes";
import { clientRepository } from "../../services/client-repository";
import { Client, ClientFormData } from "../../types/client";
import { style } from "./styles";

export default function Cliente() {
	const navigation = useNavigation<NavigationProp<any>>();
	const { width } = useWindowDimensions();
	const isCompactLayout = width < 720;
	const isVeryCompactLayout = width < 520;

	const [clients, setClients] = useState<Client[]>([]);
	const [editingClientId, setEditingClientId] = useState<string | null>(null);
	const [nome, setNome] = useState("");
	const [telefone, setTelefone] = useState("");
	const [instagram, setInstagram] = useState("");
	const [endereco, setEndereco] = useState("");
	const [observacoes, setObservacoes] = useState("");
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(false);
	const [loadingClients, setLoadingClients] = useState(true);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);
	const [successMessage, setSuccessMessage] = useState<string | null>(null);

	useEffect(() => {
		void loadClients(search);
	}, [search]);

	async function loadClients(query = "") {
		try {
			setLoadingClients(true);
			const storedClients = query.trim()
				? await clientRepository.search(query)
				: await clientRepository.list();
			setClients(storedClients);
			setErrorMessage(null);
		} catch {
			setErrorMessage("Nao foi possivel carregar os clientes.");
		} finally {
			setLoadingClients(false);
		}
	}

	function getFormData(): ClientFormData {
		return {
			nome,
			telefone,
			instagram,
			endereco,
			observacoes,
		};
	}

	function clearForm() {
		setNome("");
		setTelefone("");
		setInstagram("");
		setEndereco("");
		setObservacoes("");
		setEditingClientId(null);
		setSuccessMessage(null);
	}

	function fillForm(client: Client) {
		setEditingClientId(client.id);
		setNome(client.nome);
		setTelefone(client.telefone);
		setInstagram(client.instagram);
		setEndereco(client.endereco);
		setObservacoes(client.observacoes);
		setSuccessMessage(`Editando ${client.nome}. Altere os campos e salve.`);
	}

	function validateForm() {
		if (!nome.trim() || !telefone.trim()) {
			Alert.alert("Campos obrigatorios", "Preencha pelo menos nome e telefone.");
			return false;
		}

		return true;
	}

	async function handleSaveClient() {
		if (!validateForm()) {
			return;
		}

		try {
			setLoading(true);
			const formData = getFormData();
			let nextSuccessMessage = "";

			if (editingClientId) {
				await clientRepository.update(editingClientId, formData);
				nextSuccessMessage = "Cliente atualizado com sucesso.";
			} else {
				await clientRepository.create(formData);
				nextSuccessMessage = `Cliente ${nome} cadastrado com sucesso.`;
			}

			await loadClients(search);
			clearForm();
			setSuccessMessage(nextSuccessMessage);
		} catch {
			Alert.alert("Erro", "Nao foi possivel salvar o cliente.");
		} finally {
			setLoading(false);
		}
	}

	function handleEditClient(client: Client) {
		fillForm(client);
	}

	function handleDeleteClient(client: Client) {
		Alert.alert(
			"Excluir cliente",
			`Deseja remover ${client.nome} do cadastro?`,
			[
				{ text: "Cancelar", style: "cancel" },
				{
					text: "Excluir",
					style: "destructive",
					onPress: async () => {
						try {
							await clientRepository.remove(client.id);
							if (editingClientId === client.id) {
								clearForm();
							}
							setSuccessMessage(`Cliente ${client.nome} removido.`);
							await loadClients(search);
						} catch {
							Alert.alert("Erro", "Nao foi possivel excluir o cliente.");
						}
					},
				},
			]
		);
	}

	const isEditing = Boolean(editingClientId);

	return (
		<KeyboardAvoidingView
			style={style.container}
			behavior={Platform.OS === "ios" ? "padding" : undefined}
		>
			<View style={[style.header, isCompactLayout && style.headerCompact]}>
				<View style={style.headerTextBox}>
					<Label text="Cadastro de cliente" />
					<Text style={[style.subtitle, isCompactLayout && style.subtitleCompact]}>
						Preencha os dados para agilizar novos atendimentos.
					</Text>
				</View>

				<Button
					iconName="arrow-undo-outline"
					style={isCompactLayout ? style.headerBackButtonCompact : undefined}
					onPress={() => navigation.navigate("Main")}
				/>
			</View>

			<ScrollView
				style={style.scrollView}
				contentContainerStyle={[
					style.content,
					isCompactLayout && style.contentCompact,
				]}
				showsVerticalScrollIndicator={false}
				keyboardShouldPersistTaps="handled"
				keyboardDismissMode="on-drag"
				automaticallyAdjustKeyboardInsets
				contentInsetAdjustmentBehavior="automatic"
			>
				<View style={style.formCard}>
					<View style={style.sectionHeader}>
						<Ionicons name="person-circle-outline" size={28} style={style.sectionIcon} />
						<Text style={style.sectionTitle}>{isEditing ? "Editar cliente" : "Novo cliente"}</Text>
					</View>

					{isEditing ? (
						<View style={[style.editingBanner, isCompactLayout && style.editingBannerCompact]}>
							<Text style={style.editingBannerText}>Voce esta editando um cliente existente.</Text>
							<TouchableOpacity onPress={clearForm}>
								<Text style={style.editingBannerAction}>Cancelar edicao</Text>
							</TouchableOpacity>
						</View>
					) : null}

					<Input
						title="Nome completo *"
						value={nome}
						onChangeText={setNome}
						placeholder="Digite o nome da cliente"
					/>

					<Input
						title="Telefone *"
						value={telefone}
						onChangeText={setTelefone}
						placeholder="(19) 99999-9999"
						keyboardType="phone-pad"
					/>

					<Input
						title="Instagram"
						value={instagram}
						onChangeText={setInstagram}
						placeholder="@perfil"
						autoCapitalize="none"
					/>

					<Input
						title="Endereco"
						value={endereco}
						onChangeText={setEndereco}
						placeholder="Rua, numero e bairro"
					/>

					<Input
						title="Observacoes"
						value={observacoes}
						onChangeText={setObservacoes}
						placeholder="Preferencias, horario melhor para contato, observacoes de entrega..."
						height={110}
						textAlignVertical="top"
					/>
				</View>

				<View style={style.tipCard}>
					<Text style={style.tipTitle}>Persistencia temporaria</Text>
					<Text style={style.tipText}>
						No web, os clientes ficam salvos em localStorage. Quando voce trocar para SQLite, a tela pode continuar usando o mesmo repositorio.
					</Text>
				</View>

				<View style={[style.actionsRow, isCompactLayout && style.actionsRowCompact]}>
					<Button
						text="Limpar"
						style={[style.secondaryButton, isCompactLayout && style.stackedActionButton]}
						onPress={clearForm}
					/>
					<Button
						text={isEditing ? "Atualizar cliente" : "Salvar cliente"}
						style={[style.primaryButton, isCompactLayout && style.stackedActionButton]}
						onPress={handleSaveClient}
						loading={loading}
					/>
				</View>

				<View style={style.listCard}>
					<View style={style.sectionHeader}>
						<Ionicons name="people-outline" size={26} style={style.sectionIcon} />
						<Text style={style.sectionTitle}>Clientes cadastrados</Text>
					</View>

					<Text style={style.searchLabel}>Pesquisar cliente</Text>
					<View style={style.searchBox}>
						<Ionicons name="search-outline" size={20} color={Themes.Colors.gray} />
						<TextInput
							style={style.searchInput}
							value={search}
							onChangeText={setSearch}
							placeholder="Busque por nome, telefone, Instagram ou endereco"
							placeholderTextColor={Themes.Colors.gray}
						/>
						{search ? (
							<TouchableOpacity onPress={() => setSearch("")}> 
								<Ionicons name="close-circle" size={20} color={Themes.Colors.gray} />
							</TouchableOpacity>
						) : null}
					</View>

					<Text style={style.helperText}>
						Toque em Editar para carregar os dados no formulario acima ou em Excluir para remover o cadastro.
					</Text>

					{successMessage ? <Text style={style.successText}>{successMessage}</Text> : null}
					{errorMessage ? <Text style={style.errorText}>{errorMessage}</Text> : null}

					{loadingClients ? (
						<View style={style.emptyState}>
							<ActivityIndicator color={Themes.Colors.buttoncolor} />
							<Text style={style.emptyStateText}>Carregando clientes...</Text>
						</View>
					) : clients.length === 0 ? (
						<View style={style.emptyState}>
							<Text style={style.emptyStateTitle}>
								{search ? "Nenhum resultado encontrado" : "Nenhum cliente salvo ainda"}
							</Text>
							<Text style={style.emptyStateText}>
								{search
									? "Ajuste a pesquisa para localizar outro cliente."
									: "Cadastre o primeiro cliente para validar o fluxo no web."}
							</Text>
						</View>
					) : (
						clients.map((client) => (
							<View key={client.id} style={style.clientCard}>
								<View style={[style.clientHeader, isCompactLayout && style.clientHeaderCompact]}>
									<View style={style.clientIdentity}>
										<Text style={style.clientName}>{client.nome}</Text>
										<Text style={style.clientPhone}>{client.telefone}</Text>
									</View>
									<View style={[style.clientActions, isCompactLayout && style.clientActionsCompact]}>
										<TouchableOpacity
											style={[
												style.inlineActionButton,
												isVeryCompactLayout && style.inlineActionButtonCompact,
											]}
											onPress={() => handleEditClient(client)}
										>
											<Ionicons name="create-outline" size={18} color={Themes.Colors.titColor} />
											<Text style={style.inlineActionText}>Editar</Text>
										</TouchableOpacity>
										<TouchableOpacity
											style={[
												style.deleteInlineActionButton,
												isVeryCompactLayout && style.inlineActionButtonCompact,
											]}
											onPress={() => handleDeleteClient(client)}
										>
											<Ionicons name="trash-outline" size={18} color={Themes.Colors.titColor} />
											<Text style={style.inlineActionText}>Excluir</Text>
										</TouchableOpacity>
									</View>
								</View>

								{client.instagram ? <Text style={style.clientInfo}>Instagram: {client.instagram}</Text> : null}
								{client.endereco ? <Text style={style.clientInfo}>Endereco: {client.endereco}</Text> : null}
								{client.observacoes ? <Text style={style.clientInfo}>Observacoes: {client.observacoes}</Text> : null}
								<Text style={style.clientMeta}>Atualizado em {new Date(client.updatedAt).toLocaleString("pt-BR")}</Text>
							</View>
						))
					)}
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
}
